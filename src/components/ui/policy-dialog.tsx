import {useEffect, useRef} from 'react';
import {X} from 'lucide-react';
import {CONTACT} from '../../config/contact';

// Ekohra — Terms, Refund & Privacy Policy.
// Opens as a pop-up from any link to "#policy" (under the contact form's Send button and in the footer).
export const POLICY_UPDATED='13 December 2026';

const refunds=[
  ['Within 24 hours','100% of the advance','₹3,200'],
  ['24 to 48 hours','80% of the advance','₹2,560'],
  ['2 to 7 days','50% of the advance','₹1,600'],
  ['After 7 days','No refund','₹0'],
];

export function openPolicy(){
  if(location.hash!=='#policy')history.pushState(null,'','#policy');
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

export default function PolicyDialog(){
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const sync=()=>{
      const d=dialog.current;if(!d)return;
      if(location.hash==='#policy'&&!d.open){d.showModal();d.scrollTop=0}
      if(location.hash!=='#policy'&&d.open)d.close();
    };
    sync();
    window.addEventListener('hashchange',sync);
    return()=>window.removeEventListener('hashchange',sync);
  },[]);
  const onClose=()=>{if(location.hash==='#policy')history.replaceState(null,'',location.pathname+location.search)};
  const close=()=>dialog.current?.close();
  return <dialog ref={dialog} className="policy-dialog" aria-labelledby="policy-title" onClose={onClose} onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="policy-top"><span>EKOHRA · POLICY</span><button type="button" onClick={close} aria-label="Close policy"><X size={20}/></button></div>
    <article className="policy-body">
      <h2 id="policy-title">Terms, Refunds <em>&amp; Privacy</em></h2>
      <p className="policy-updated">Last updated: {POLICY_UPDATED}</p>
      <p>These terms explain how we work together. By sending us an enquiry or placing an order with Ekohra, you agree to them. Your project proposal will confirm the exact price, deliverables and timeline.</p>

      <h3>1. What we do (and don’t)</h3>
      <ul>
        <li>Ekohra provides <strong>website design and development</strong>.</li>
        <li><strong>Hosting, domain names, business email</strong> and any paid third-party services or plugins are <strong>not included</strong>. You buy and own these directly. We’re happy to point you in the right direction, but we aren’t responsible for their cost, renewals, downtime or billing.</li>
      </ul>

      <h3>2. Pricing &amp; payment</h3>
      <ul>
        <li>Prices on our website are <strong>starting prices</strong>. Your final price is confirmed in your proposal.</li>
        <li>A <strong>40% advance</strong> of the total project cost is required to start. Work begins once the advance is received.</li>
        <li>The remaining <strong>60% is due before final delivery</strong>. The finished website is handed over or launched after full payment.</li>
      </ul>

      <h3>3. Cancellations &amp; refunds</h3>
      <p>Refunds apply <strong>only to the 40% advance</strong>, and are based on how long after paying the advance you cancel:</p>
      <div className="policy-table-wrap"><table className="policy-table">
        <thead><tr><th scope="col">You cancel</th><th scope="col">Refund</th><th scope="col">Example*</th></tr></thead>
        <tbody>{refunds.map(([when,refund,example])=><tr key={when}><td>{when}</td><td>{refund}</td><td>{example}</td></tr>)}</tbody>
      </table></div>
      <p className="policy-note">*For an ₹8,000 project, the advance is ₹3,200. Cancelling 30 hours after paying it means a refund of 80% of ₹3,200 = ₹2,560.</p>
      <ul>
        <li>After 7 days, most of the work is already done, so the advance is <strong>non-refundable</strong>.</li>
        <li>Approved refunds are sent back to the original payment method within <strong>7 working days</strong>.</li>
      </ul>

      <h3>4. Your input &amp; design approval</h3>
      <ul>
        <li>Before we start, we need your details: a <strong>call and/or the information</strong> for your website (text, images, logo, references, what you like). The better the input, the better the result.</li>
        <li>We design based on what you share. If you ask us to go ahead with a design direction, that becomes the <strong>approved design</strong>.</li>
        <li>Once a design is approved, asking for a <strong>completely different website or a full redesign</strong> (for example, “I actually had another website in mind”) isn’t part of the project. You can either continue with the approved design, or cancel under the refund policy in section 3.</li>
        <li>Delays in sharing content or feedback may move the delivery date.</li>
      </ul>

      <h3>5. Changes &amp; revisions</h3>
      <ul>
        <li>You get <strong>up to 5 changes before final delivery</strong>, for example changing how a feature works, rearranging a section, or adjusting a page’s layout, within the approved design.</li>
        <li>Changes requested <strong>after final delivery</strong> are charged at <strong>₹150 per change</strong>.</li>
        <li>New pages, new features or bigger additions are quoted separately.</li>
        <li>If something we built doesn’t work as agreed, we’ll fix it <strong>free within 7 days</strong> of delivery. That’s a fix, not a change.</li>
      </ul>

      <h3>6. Content &amp; ownership</h3>
      <ul>
        <li>You confirm you have the rights to the text, images and logos you send us.</li>
        <li>Once the project is fully paid, the final website is yours.</li>
        <li>We may show your project in our portfolio or on Instagram, unless you ask us not to.</li>
      </ul>

      <h3>7. Privacy</h3>
      <ul>
        <li>Our contact form collects your <strong>name, business name (optional), email and message</strong>. We use them only to reply to you and prepare your proposal.</li>
        <li>Form messages are delivered to our inbox through Web3Forms, a form-delivery service. We never sell or share your details for marketing.</li>
        <li>While you type, a draft of the form is saved <strong>only on your own device</strong>, so you don’t lose it. It’s removed once you send it.</li>
        <li>We don’t use advertising or tracking cookies.</li>
        <li>You can ask us to delete your details at any time.</li>
      </ul>

      <h3>8. Contact &amp; updates</h3>
      <ul>
        <li>Questions about these terms? Use the contact form{CONTACT.instagram?<> or message us on Instagram <a href={`https://instagram.com/${CONTACT.instagram}`} target="_blank" rel="noopener">@{CONTACT.instagram}</a></>:null}.</li>
        <li>We may update these terms from time to time. The version shared with your proposal applies to your project.</li>
        <li>These terms are governed by the laws of India.</li>
      </ul>
    </article>
    <div className="policy-foot"><button type="button" className="liquid-link" onClick={close}>Got it</button></div>
  </dialog>
}
