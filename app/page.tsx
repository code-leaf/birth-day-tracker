import BirthdayCard from '@/components/BirthdayCard';
import { FAMILY_MEMBERS } from '@/data/config';

export default function Home() {
  return (
    <main className='min-h-screen py-16 px-4 flex flex-col items-center relative overflow-hidden'>
      {/* 背景の装飾アイコン */}
      <div className='absolute top-10 left-[5%] text-6xl animate-float opacity-30 hidden md:block'>
        🎈
      </div>
      <div
        className='absolute top-20 right-[10%] text-6xl animate-float opacity-30 hidden md:block'
        style={{ animationDelay: '1s' }}
      >
        ✨
      </div>
      <div
        className='absolute top-[40%] left-[2%] text-5xl animate-float opacity-20 hidden md:block'
        style={{ animationDelay: '0.5s' }}
      >
        🎵
      </div>
      <div
        className='absolute top-[60%] right-[3%] text-5xl animate-float opacity-20 hidden md:block'
        style={{ animationDelay: '1.2s' }}
      >
        🍭
      </div>
      <div
        className='absolute bottom-20 left-[8%] text-6xl animate-float opacity-30 hidden md:block'
        style={{ animationDelay: '1.5s' }}
      >
        🌟
      </div>
      <div
        className='absolute bottom-10 right-[5%] text-7xl animate-float opacity-30 hidden md:block'
        style={{ animationDelay: '0.8s' }}
      >
        🎁
      </div>

      {/* ウィンドウの80%幅のコンテナ */}
      <div className='w-full md:w-[80%] z-10 flex flex-col items-center'>
        <header className='text-center mb-16 w-full'>
          <h1 className='text-5xl md:text-8xl font-black mb-10 flex flex-wrap justify-center items-center gap-6'>
            <span className='animate-bounce-custom text-7xl md:text-9xl'>
              🎂
            </span>
            <span className='text-pink-600 drop-shadow-[0_4px_0_rgba(0,0,0,0.1)]'>
              たんじょうび
            </span>
            <span className='text-blue-600 drop-shadow-[0_4px_0_rgba(0,0,0,0.1)]'>
              カウントダウン
            </span>
            <span
              className='animate-bounce-custom text-7xl md:text-9xl'
              style={{ animationDelay: '0.5s' }}
            >
              🌈
            </span>
          </h1>
          <p className='text-2xl md:text-3xl font-black text-pink-950 bg-white/30 px-8 py-3 rounded-2xl'>
            みんなの誕生日はいつかな？✨
          </p>
        </header>

        {/* リスト表示 */}
        <div className='w-[85%] mx-auto flex flex-col' style={{ gap: '3rem' }}>
          {FAMILY_MEMBERS.map((member, index) => (
            <BirthdayCard key={member.name} member={member} index={index} />
          ))}
        </div>

        <footer className='mt-24 mb-16 text-center'>
          <p className='text-2xl md:text-3xl font-black text-pink-950 bg-white/50 backdrop-blur-sm rounded-2xl px-6 py-3 inline-block'>
            今日もハッピー！
            <br className='md:hidden' />
            あしたもラッキー！✨
          </p>
        </footer>
      </div>
    </main>
  );
}
