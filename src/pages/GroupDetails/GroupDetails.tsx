import { ArrowLeft, Plus, UserPlus, Wallet } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { BalanceList } from '../../components/balances/BalanceList';
import { Button } from '../../components/common/Button';
import { Feedback } from '../../components/common/Feedback';
import { Loader } from '../../components/common/Loader';
import { ExpenseForm } from '../../components/expenses/ExpenseForm';
import { ExpenseList } from '../../components/expenses/ExpenseList';
import { AddMemberForm } from '../../components/groups/AddMemberForm';
import { SettlementForm } from '../../components/settlements/SettlementForm';
import { SettlementHistory } from '../../components/settlements/SettlementHistory';
import { SettlementSuggestions } from '../../components/settlements/SettlementSuggestions';
import { useAuth } from '../../context/useAuth';
import { money } from '../../utils/money';
import { tabs, useGroupDetails } from './useGroupDetails';

export function GroupDetails() {
  const { groupId = '' } = useParams();
  const { user } = useAuth();
  if (!user) return null;
  return <GroupWorkspace key={groupId} id={groupId} currentId={user.id} />;
}

function GroupWorkspace({ id, currentId }: { id: string; currentId: string }) {
  const view = useGroupDetails(id, currentId);
  const group = view.group.data;
  const ledger = view.balances.data;
  const close = () => view.setDialog(undefined);
  return <>
    <Link className="back" to="/"><ArrowLeft size={17} aria-hidden="true" /> Your groups</Link>
    {view.group.loading && <Loader />}
    <Feedback error={view.group.error} retry={view.group.reload} />
    {group && <>
      <div className="page-head group-title"><div><h1>{group.name}</h1>{group.description && <p>{group.description}</p>}</div>
        <Button onClick={() => view.setDialog({ type: 'expense' })}><Plus size={18} aria-hidden="true" /> Add expense</Button></div>

      <div className="metrics">
        <div><span>Total expenses</span><strong>{view.totalPaid === undefined ? '—' : money(view.totalPaid)}</strong></div>
        <div><span>Your net balance</span><strong className={view.net < 0 ? 'debt' : 'credit'}>{ledger ? money(view.net) : '—'}</strong></div>
        <div><span>Outstanding repayments</span><strong>{view.outstanding === undefined ? '—' : money(view.outstanding)}</strong></div>
      </div>
      <Feedback error={view.balances.error} retry={view.balances.reload} />

      <nav className="tabs" aria-label="Group sections">
        {tabs.map(tab => <button type="button" key={tab} aria-current={view.tab === tab ? 'page' : undefined}
          onClick={() => view.setTab(tab)}>{tab}</button>)}
      </nav>
      <section className="panel" aria-label={view.tab}>
        {view.tab === 'Expenses' && <ExpenseList group={group} currentId={currentId} revision={view.expenseRevision}
          onChanged={view.expenseChanged} onEdit={expense => view.setDialog({ type: 'expense', expense })} />}
        {view.tab === 'Balances' && (ledger ? <BalanceList rows={ledger.balances} members={group.members} currentId={currentId} /> : view.balances.loading && <Loader />)}
        {view.tab === 'Settlements' && <>
          <div className="section-head"><h2>Suggested repayments</h2>{ledger && view.net < 0 && <Button onClick={() => view.setDialog({ type: 'repayment' })}>
            <Wallet size={17} aria-hidden="true" /> Record repayment</Button>}</div>
          {ledger ? <SettlementSuggestions suggestions={ledger.suggestions} members={group.members} currentId={currentId}
            onSelect={suggestion => view.setDialog({ type: 'repayment', suggestion })} /> : view.balances.loading && <Loader />}
          <h2 className="history-title">Repayment history</h2>
          <SettlementHistory group={group} currentId={currentId} revision={view.settlementRevision} />
        </>}
        {view.tab === 'Members' && <>
          <div className="section-head"><h2>{group.members.length} {group.members.length === 1 ? 'member' : 'members'}</h2>
            {group.createdBy === currentId && <Button onClick={() => view.setDialog({ type: 'member' })}><UserPlus size={17} aria-hidden="true" /> Add member</Button>}</div>
          <ul className="ledger">{group.members.map(member => <li key={member.id}>
            <div className="row-primary"><strong>{member.name}{member.id === currentId ? ' (you)' : ''}</strong><span className="muted">{member.email}</span></div>
            {member.id === group.createdBy && <span className="muted">Creator</span>}
          </li>)}</ul>
        </>}
      </section>
      {view.dialog?.type === 'member' && <AddMemberForm id={group.id} onClose={close} onAdded={view.memberAdded} />}
      {view.dialog?.type === 'expense' && <ExpenseForm group={group} currentId={currentId} original={view.dialog.expense}
        onClose={close} onSaved={() => { close(); view.expenseChanged(); }} />}
      {view.dialog?.type === 'repayment' && <SettlementForm group={group} currentId={currentId} rows={ledger?.balances}
        suggestion={view.dialog.suggestion} balanceError={view.balances.error} onClose={close}
        onRecorded={view.repaymentRecorded} reloadBalances={view.balances.reload} />}
    </>}
  </>;
}
