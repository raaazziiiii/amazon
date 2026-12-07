import React from 'react';
import winterBannerImage from '../assets/winter/WhatsApp Image 2026-12-07 at 3.54.30 PM.jpeg';

const WinterEditBanner = () => {
  return (
    <section className='winter-edit-banner mb-8 overflow-hidden rounded-3xl' aria-label='Winter edit collection'>
      <img
        className='winter-edit-photo'
        src={winterBannerImage}
        alt='Snowy mountains, evergreen trees, and winter clothing'
        onError={(event) => { event.currentTarget.style.display = 'none'; }}
      />
      <div className='winter-edit-fallback' aria-hidden='true' />
      <div className='winter-edit-overlay' aria-hidden='true' />
      <div className='winter-snow-layer winter-snow-back' aria-hidden='true' />
      <div className='winter-snow-layer winter-snow-middle' aria-hidden='true' />
      <div className='winter-snow-layer winter-snow-front' aria-hidden='true' />
      <div className='winter-edit-copy'>
        <p className='text-xs uppercase tracking-[.28em] text-butter/90'>New season</p>
        <h2 className='prata-regular mt-2 text-3xl sm:text-5xl'>Winter edit</h2>
        <p className='mt-2 text-sm text-butter/90 sm:text-base'>Discover cozy winter styles for cooler days.</p>
      </div>
    </section>
  );
};

export default WinterEditBanner;
