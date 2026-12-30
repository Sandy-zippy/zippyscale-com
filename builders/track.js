/* Ad tracking for this page. OFF until PIXEL holds ZippyScale's own Meta pixel ID (never a client's).
   When it is switched on, change "No Cookies. No Trackers." on /privacy/ in the same release.
   Only step names go to Meta. Nothing typed into the form is ever sent. */
(()=>{const PIXEL='',HOST='www.zippyscale.com';
const id=window.ZS_TEST_PIXEL||PIXEL;
if(!/^\d{10,20}$/.test(id)||(location.hostname!=HOST&&!window.ZS_TEST_PIXEL)||navigator.globalPrivacyControl)return;
const steps={video_started:['trackCustom','VideoStarted'],video_halfway:['trackCustom','VideoHalfway'],video_finished:['trackCustom','VideoFinished'],form_started:['trackCustom','FormStarted'],form_sent:['track','Lead'],calendar_loaded:['trackCustom','CalendarSeen'],call_booked:['track','Schedule']},sent={};
if(!window.fbq){const n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};window._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
const s=document.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';document.head.append(s)}
fbq('set','autoConfig',false,id);fbq('init',id);fbq('track','PageView');
const send=e=>{const m=e&&steps[e.event];if(!m||sent[e.event])return;sent[e.event]=1;fbq(m[0],m[1])};
const d=window.dataLayer=window.dataLayer||[],push=d.push.bind(d);d.forEach(send);d.push=(...a)=>{a.forEach(send);return push(...a)}})();
