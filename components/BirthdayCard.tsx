'use client';

import { useEffect, useState } from 'react';
import {
  calculateAge,
  daysUntilBirthday,
  toJapaneseEra,
  FamilyMember,
} from '@/lib/birthday';

interface Props {
  member: FamilyMember;
  index: number;
}

export default function BirthdayCard({ member, index }: Props) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  const days = daysUntilBirthday(member.birthday);
  const age = calculateAge(member.birthday);
  const era = toJapaneseEra(member.birthday);

  // 背景色のローテーション
  const bgVars = [
    '--row-1',
    '--row-2',
    '--row-3',
    '--row-4',
    '--row-5',
    '--row-6',
  ];
  const bgColor = `var(${bgVars[index % bgVars.length]})`;

  // 枠線色ローテーション
  const borderColors = [
    'border-pink-400',
    'border-yellow-400',
    'border-green-400',
    'border-purple-400',
    'border-blue-400',
    'border-orange-400',
  ];
  const borderColor = borderColors[index % borderColors.length];

  // 装飾アイコン
  const decoIcons = ['🍰', '🎁', '🍭', '🎡', '🎠', '🎸'];
  const icon = decoIcons[index % decoIcons.length];

  const isToday = days === 0;
  const isSoon = days > 0 && days <= 7;

  // モコモコ丸角
  const blobShape =
    index % 2 === 0
      ? 'rounded-[60px_40px_80px_30px]'
      : 'rounded-[40px_80px_40px_70px]';

  const cardClasses = `
    transition-all duration-300 hover:scale-[1.03] hover:-rotate-1
    flex flex-col items-center
    p-6 md:p-10 relative
    border-8 ${borderColor}
    shadow-[10px_10px_0px_rgba(0,0,0,0.06)]
    ${blobShape}
    ${isToday ? 'rainbow-glow !border-none scale-105 z-20' : ''}
    ${isSoon ? 'animate-float' : ''}
  `;

  if (!isVisible) return <div className='h-75 w-full opacity-0' />;

  return (
    <div
      className={`animate-fade-in ${cardClasses}`}
      style={{ backgroundColor: isToday ? undefined : bgColor }}
    >
      {/* 左上の装飾アイコン */}
      <div className='absolute -top-6 -left-6 text-4xl md:text-6xl rotate-[-15deg] drop-shadow-lg'>
        {icon}
      </div>
      {/* 右下キラキラ */}
      <div className='absolute -bottom-4 -right-4 text-3xl md:text-5xl animate-pulse'>
        ✨
      </div>
      {/* 名前 */}
      <div className='flex-1 flex flex-col items-center justify-center gap-2 mb-4 md:mb-6 min-w-0 md:min-w-45'>
        <h2 className='text-2xl md:text-4xl font-black text-gray-800 tracking-tight'>
          {member.name}
        </h2>
      </div>
      {/* 年齢 */}
      <div
        className='flex-1 flex items-center justify-center mb-4 md:mb-6'
        style={{ gap: '0.5rem' }}
      >
        <span className='text-sm md:text-xl font-black text-gray-400'>
          ねんれい
        </span>
        <div className='flex items-baseline gap-1 md:gap-2'>
          <span className='font-fredoka text-4xl md:text-7xl font-black text-pink-500'>
            {age}
          </span>
          <span className='text-lg md:text-2xl font-black text-gray-700'>
            さい
          </span>
        </div>
      </div>
      {/* 西暦 */}
      <div
        className='flex-1 flex items-center justify-center mb-4 md:mb-6'
        style={{ gap: '0.5rem' }}
      >
        <span className='text-sm md:text-xl font-black text-gray-400'>
          せいれき
        </span>
        <span className='text-base md:text-2xl font-bold text-gray-700'>
          {member.birthday.replace(/-/g, '/')}
        </span>
      </div>
      {/* 和暦 */}
      <div
        className='flex-1 flex items-center justify-center mb-6 md:mb-8'
        style={{ gap: '0.5rem' }}
      >
        <span className='text-sm md:text-xl font-black text-gray-400'>
          われき
        </span>
        <span className='text-base md:text-2xl font-bold text-gray-700'>
          {era}
        </span>
      </div>
      {/* カウントダウン */}
      <div
        className='flex-[1.5] flex flex-col items-center justify-center p-6 md:p-10 bg-white/40 rounded-4xl md:rounded-[40px] border-4 border-dashed border-white/70 min-w-40 md:min-w-55'
        style={{ margin: '0.25rem' }}
      >
        {isToday ? (
          <div className='flex flex-col items-center gap-2 animate-bounce-custom'>
            <span className='text-5xl md:text-6xl'>🍰✨</span>
            <span className='text-3xl md:text-4xl font-black text-red-500'>
              きょうだね！
            </span>
          </div>
        ) : (
          <div
            className='flex flex-col items-center'
            style={{ gap: '0.25rem' }}
          >
            {isSoon && (
              <span className='bg-yellow-400 text-white text-sm md:text-base px-3 py-1 md:px-4 md:py-2 rounded-2xl font-black animate-pulse mb-1'>
                🎉もうすぐ！
              </span>
            )}
            <span className='text-sm md:text-xl font-black text-gray-600'>
              おたんじょうびまで
            </span>
            <div className='flex items-baseline' style={{ gap: '0.5rem' }}>
              <span className='text-base md:text-2xl font-black text-gray-700'>
                あと
              </span>
              <span className='font-fredoka text-[48px] md:text-[80px] font-black leading-none text-blue-600 [text-shadow:2px_2px_0_white]'>
                {days}
              </span>
              <span className='text-base md:text-2xl font-black text-gray-700'>
                にち
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
