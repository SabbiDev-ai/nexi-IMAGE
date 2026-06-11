export default function Home() {
  return (
<> 
<div className='container mx-auto'>
  <ul className='flex gap-4 item-center justify-center mt-4 p-4 rounded-lg z-10 relative bg-zinc-950 opacity-50'>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/">Home</a>
    </li>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/contact">Contact</a>
    </li>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/services">Services</a>
    </li>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/category">Category</a>
    </li>
    <li className='text-white font-bold text-lg font-mono'>
      <a href="/about">About</a>
    </li>
  </ul>
</div>

<div 
  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url('/container.jpg')` }}
>
</div>

</>
  );
}
