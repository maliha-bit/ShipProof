import { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import Img from '../components/Img.jsx';
import { IMAGES } from '../utils/data.js';

const T = {
  bn: {
    hi: 'আসসালামু আলাইকুম, রফিক ভাই', step: 'কাস্টমস ধাপ', due: 'শেষ সময় আজ বিকেল ৩টা',
    task: 'অ্যাসেসমেন্ট ও ডিউটি পরিশোধ', photo: 'ছবি তুলুন (প্রমাণ)', retake: 'আবার তুলুন',
    done: 'সম্পন্ন', doneMsg: 'ধন্যবাদ! ম্যানেজারকে জানানো হয়েছে।', need: 'সম্পন্ন করতে একটি ছবি দিন', lang: 'English',
  },
  en: {
    hi: 'Hello, Rafiq bhai', step: 'Customs step', due: 'Due today 3:00 PM',
    task: 'Assessment and duty payment', photo: 'Take photo (proof)', retake: 'Retake',
    done: 'Done', doneMsg: 'Thanks! The manager has been told.', need: 'Add one photo to finish', lang: 'বাংলা',
  },
};

export default function ClerkPage({ shipment, onComplete, go }) {
  const [lang, setLang] = useState('bn');
  const [photo, setPhoto] = useState(null); // { url, name }
  const t = T[lang];
  const step = shipment.steps.find((x) => x.type === 'Customs');
  const finished = step.state === 'done';

  useEffect(() => () => photo && URL.revokeObjectURL(photo.url), [photo]);

  const pick = (e) => {
    const f = e.target.files?.[0];
    if (f) setPhoto({ url: URL.createObjectURL(f), name: f.name });
  };

  return (
    <div className="page fade-up clerk-layout">
      <div className="phone" aria-label="Clerk phone view">
        <div className="phone-notch" />
        <div className={`phone-screen ${lang === 'bn' ? 'bn' : ''}`} lang={lang}>
          <div className="phone-top">
            <span>{t.hi}</span>
            <button className="lang-btn" onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}>{t.lang}</button>
          </div>
          <div className="clerk-card">
            <span className="clerk-id">{shipment.id} · {shipment.lc}</span>
            <h2>{t.step}</h2>
            <p>{t.task}</p>
            <p className={`clerk-due ${finished ? 'ok' : ''}`}><Icon name="clock" size={16} /> {finished ? step.due : t.due}</p>
          </div>

          {finished ? (
            <div className="clerk-done"><Icon name="check" size={36} /><p>{t.doneMsg}</p></div>
          ) : (
            <>
              <label className="photo-drop">
                {photo ? <img src={photo.url} alt="Proof preview" /> : <Img src={IMAGES.truck} alt="" className="photo-ghost" />}
                <span className="photo-cta"><Icon name="camera" size={20} /> {photo ? t.retake : t.photo}</span>
                <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={pick} />
              </label>
              <button className="btn btn-primary btn-big" disabled={!photo} onClick={() => onComplete(shipment.id, 'Customs', photo.name)}>
                <Icon name="check" size={22} /> {t.done}
              </button>
              {!photo && <p className="clerk-hint">{t.need}</p>}
            </>
          )}
        </div>
      </div>

      <aside className="clerk-side">
        <h1>One link. No login. Big buttons.</h1>
        <p className="muted">The C&F clerk gets this page by SMS. One tap and a photo replace repeated status calls, and the factory gets timestamped proof.</p>
        <ul className="ticks">
          <li><Icon name="check" size={18} /> Bangla first, English on tap</li>
          <li><Icon name="check" size={18} /> Light page, update retried on weak internet</li>
          <li><Icon name="check" size={18} /> Silent step escalates by SMS</li>
        </ul>
        <button className="btn btn-ghost" onClick={() => go('owner')}>See it on the owner dashboard <Icon name="arrow" size={18} /></button>
      </aside>
    </div>
  );
}
