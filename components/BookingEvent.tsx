'use client';

import { useState } from 'react';

const BookingEvent = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e : React.FormEvent) => {
    e.preventDefault(); // prevent page refresh

    if (!email) return; // optional validation

    setTimeout(() => {
      setSubmitted(true);
    }, 1000); // simulate async operation
  };

  return (
    <div className="book-event">
      {submitted ? (
        <p className="text-sm">Thank you for signing up!</p>
      ) : (
        <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
          <div className='flex flex-col gap-2'>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className='bg-dark-200 rounded-[6px] px-5 py-2.5'
            />
          </div>

          <button type="submit" className="bg-primary hover:bg-primary/90 w-full cursor-pointer items-center justify-center rounded-[6px] px-4 py-2.5 text-lg font-semibold text-black"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default BookingEvent;
