import { Link } from 'react-router-dom'

export function HomePage() {
  return <div className="mx-auto max-w-5xl p-4 font-sans leading-relaxed sm:p-8">
    <a className="underline" href="#main-content">Skip to content</a>
    <div className="space-y-3">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <Link className="underline" to="/" aria-label="Lifepath home"><span>lifepath</span></Link>
        <nav className="flex flex-wrap gap-4" aria-label="Main navigation"><a className="underline" href="#possibilities">The possibilities</a><a className="underline" href="#your-path">Your next chapter</a></nav>
        <div className="space-y-3"><Link className="underline" to="/sign-in">Sign in</Link><Link className="inline-block rounded border px-4 py-2" to="/app">Open Lifepath </Link></div>
        
      </header>
    </div>
    <main id="main-content">
      <section className="space-y-4 py-8" aria-labelledby="hero-heading">
        <div className="space-y-3"><span>✳</span> A LITTLE DIRECTION. A LOT OF POSSIBILITY.</div>
        
        <div className="space-y-3"><h1 className="text-4xl font-bold" id="hero-heading">YOUR LIFE.<br />YOUR WAY.</h1><span>a work in progress ♡</span></div>
        <div className="space-y-3"><p>Big dreams meet small, doable steps.<br />Make room for the life you want to live.</p><Link className="inline-block rounded border px-4 py-2" to="/sign-up">Start your journey </Link><span>Your goals. Your pace. Your Lifepath.</span></div>
        <div className="space-y-3"><span>PLAN A LITTLE. LIVE A LOT.</span><a className="underline" href="#possibilities">There’s more to your story </a><span>01 / THE BEGINNING</span></div>
      </section>

      <section className="space-y-4 py-8" id="possibilities" aria-labelledby="possibilities-heading">
        <div className="space-y-3"><p>A PLACE FOR THE BIG PICTURE</p><span>02 / THE POSSIBILITIES</span></div>
        <div className="space-y-3"><h2 className="text-2xl font-semibold" id="possibilities-heading">DREAM IT.<br />MAKE A MOVE.</h2><p>Life doesn’t follow a straight line.<br />Give your ideas a home, find your next step,<br /> and see how it all connects.</p></div>
        <div className="space-y-3">
          <article className="space-y-3 py-4"><div className="space-y-3"><span>01 / CHAPTERS</span></div><div className="space-y-3"><span>THE NEXT</span><strong>CHAPTER</strong><span>begins with you.</span></div><h3 className="text-xl font-semibold">Turn the page.</h3><p>A fresh start, a new season, a different direction. Build chapters around what matters to you.</p><Link className="underline" to="/app/chapters">Explore your chapters </Link></article>
          <article className="space-y-3 py-4"><div className="space-y-3"><span>02 / GOALS & QUESTS</span></div><div className="space-y-3"><span><i>01</i> Dream something big <span>↗</span></span><span><i>02</i> Find a small first step <span>↗</span></span><span><i>03</i> Make it happen <span>✳</span></span></div><h3 className="text-xl font-semibold">Small steps. Big things.</h3><p>Break your ambitions into goals, milestones, and quests. Give today a little direction.</p><Link className="underline" to="/app/goals">Find your next step </Link></article>
          <article className="space-y-3 py-4"><div className="space-y-3"><span>03 / LIFE MAP</span></div><div className="space-y-3"><span>The big dream ✳</span><span>A first step</span><span>What’s next ↗</span></div><h3 className="text-xl font-semibold">Connect the dots.</h3><p>See how your goals fit together. Map the possibilities and discover a path that feels like yours.</p><Link className="underline" to="/app/map">See the bigger picture </Link></article>
        </div>
        <div className="space-y-3"><span>✳</span><p>And don’t forget the good bits.<br /><span>Save memories and reflections along the way.</span></p><Link className="underline" to="/app/journey">Meet your journey </Link></div>
      </section>

      <section className="space-y-4 py-8" id="your-path" aria-labelledby="next-heading"><div className="space-y-3"><p>NO PERFECT PLAN REQUIRED</p><span>03 / WHAT’S NEXT</span></div><div className="space-y-3"><h2 className="text-2xl font-semibold" id="next-heading">GOOD THINGS<br />START HERE.</h2></div><div className="space-y-3"><p>You don’t need to have it all figured out.<br />Just a little curiosity, and a first step.</p><Link className="inline-block rounded border px-4 py-2" to="/sign-up">Let’s see where you go </Link></div><footer><Link className="underline" to="/"><span>lifepath</span></Link><span>A life in progress is a life well lived.</span><a className="underline" href="#main-content">Back to top ↑</a></footer></section>
    </main>
  </div>
}
