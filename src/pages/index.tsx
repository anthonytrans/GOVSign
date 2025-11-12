import dynamic from 'next/dynamic';

const GOVSignTab = dynamic(() => import('../components/GOVSignTab'), {
  ssr: false,
  loading: () => <p>Loading GOVSignTab...</p>
});

export default function Home() {
  return (
    <>
      <p>✅ index.tsx is rendering</p>
      <GOVSignTab />
    </>
  );
}
