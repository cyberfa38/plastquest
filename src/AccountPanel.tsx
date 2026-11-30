import { useState } from 'react';
import { createAuthClient } from 'better-auth/react';
import { ShieldCheck, Cloud, UserRound, LogOut } from 'lucide-react';

const authClient = createAuthClient({ baseURL: window.location.origin });

type Props={localName:string;onNameChange:(name:string)=>void;xp:number;level:number;attempts:number};
export default function AccountPanel({localName,onNameChange,xp,level,attempts}:Props){
 const [mode,setMode]=useState<'signin'|'signup'>('signin');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [name,setName]=useState(localName);
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);
 const [isError,setIsError]=useState(false);
 const sessionQuery=authClient.useSession();
 const session=sessionQuery.data?.session;
 const user=sessionQuery.data?.user;
 const submit=async(e:React.FormEvent)=>{
  e.preventDefault();setMessage('');setIsError(false);setBusy(true);
  try{
   const result=mode==='signup'
    ? await authClient.signUp.email({name:name.trim()||localName||'PLASTQUEST Resident',email,password})
    : await authClient.signIn.email({email,password});
   if(result.error){setMessage(result.error.message||'Authentication failed.');setIsError(true);}
   else {setMessage(mode==='signup'?'Account created. Check your email if verification is required.':'Signed in successfully.');}
  }catch{setMessage('Authentication service is not available yet. Please try again later.');setIsError(true);}
  finally{setBusy(false);}
 };
 const logout=async()=>{setBusy(true);try{await authClient.signOut();setMessage('Signed out.');}catch{setMessage('Sign-out failed.');setIsError(true)}finally{setBusy(false)}};
 return <><div className="account-grid"><section className="account-card"><div className="eyebrow"><ShieldCheck size={14}/> SECURE ACCOUNT</div>
  {user?<><div className="account-user"><div className="avatar">{(user.name||user.email||'U').slice(0,1).toUpperCase()}</div><div><b>{user.name||'PLASTQUEST member'}</b><small>{user.email}</small></div></div><p>Your account session is active. Cloud progress sync is the next development stage.</p><button className="account-primary" onClick={logout} disabled={busy}><LogOut size={14} style={{verticalAlign:'-2px',marginRight:7}}/>{busy?'Please wait…':'Sign out'}</button></>
  :<><div className="account-tabs"><button className={mode==='signin'?'active':''} onClick={()=>{setMode('signin');setMessage('')}}>Sign in</button><button className={mode==='signup'?'active':''} onClick={()=>{setMode('signup');setMessage('')}}>Create account</button></div><form className="account-form" onSubmit={submit}>{mode==='signup'&&<input value={name} onChange={e=>{setName(e.target.value);onNameChange(e.target.value)}} placeholder="Display name" autoComplete="name"/>}<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" autoComplete="email"/><input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password (min. 8 characters)" autoComplete={mode==='signup'?'new-password':'current-password'}/><button className="account-primary" disabled={busy}>{busy?'Please wait…':mode==='signup'?'Create account':'Sign in'}</button></form><p>Account endpoints are connected to Better Auth, but signup/sign-in will remain unavailable until the production secret and deployment configuration are set.</p></>}
  {message&&<p className={'account-message '+(isError?'error':'success')}>{message}</p>}</section>
 <section className="account-card"><div className="eyebrow"><Cloud size={14}/> LOCAL PROGRESS</div><h2>Current journey</h2><p>This progress is saved in this browser only until cloud sync is implemented.</p><div className="account-summary"><div><b>{xp}</b><small>Total XP</small></div><div><b>Level {level}</b><small>Current level</small></div><div><b>{attempts}</b><small>Boss attempts</small></div></div></section></div>
 <section className="account-card account-roadmap"><div className="eyebrow">AUTH & MEMBERSHIP ROADMAP</div><h2>Building your member experience</h2><div className="account-roadmap-item"><ShieldCheck size={18}/><div><b>Authentication UI + Better Auth route</b><small>Implemented · configuration still required</small></div></div><div className="account-roadmap-item"><Cloud size={18}/><div><b>Cloud progress sync</b><small>Next: secure API endpoints, session-scoped D1 data and local-progress import</small></div></div><div className="account-roadmap-item"><UserRound size={18}/><div><b>Membership tiers & admin tools</b><small>Later: roles, entitlements and payment integration</small></div></div><p className="account-message">Never use real credentials until the service is deployed and verified. Current progress remains device-local.</p></section></>;
}
