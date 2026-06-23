"use client";

import { useState } from "react";
import IconArtwork from "./icon-artwork";
import { icons } from "./icon-data";
import RandomBrandMark from "./random-brand-mark";
import { useIconSearch } from "./hooks/use-icon-search";

const homeIcons = icons.slice(0, 18);

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="A selection of grayscale hand-drawn icons">
      <img className="flight-path" src="/assets/figma/flight-path.png" alt="" />
      <img className="paper-plane" src="/assets/figma/layer17.svg" alt="" />
      <div className="pencil-sticker">
        <img className="sticker-stock" src="/assets/figma/sticker-stock.svg" alt="" />
        <img className="pencil-drawing" src="/assets/figma/edit-pencil-vector-artwork1.svg" alt="" />
      </div>
      <div className="camera-sticker">
        <img className="scalloped-sticker" src="/assets/figma/scalloped-sticker.svg" alt="" />
        <img className="camera-drawing" src="/assets/figma/camera-vector-artwork.svg" alt="" />
      </div>
      <div className="coffee-sticker">
        <img src="/assets/figma/coffee-cup-vector-artwork.svg" alt="" />
      </div>
      <img className="headphones-drawing" src="/assets/figma/headphones-vector-artwork.svg" alt="" />
      <div className="selection-box" aria-hidden="true">
        <i className="handle handle-tl" /><i className="handle handle-tr" />
        <i className="handle handle-bl" /><i className="handle handle-br" />
      </div>
      <span className="selection-label">camera.svg</span>
      <img className="pointer-drawing" src="/assets/figma/layer15.svg" alt="" />
    </div>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const iconsToSearch = query.trim() ? icons : homeIcons;

  const visibleIcons = useIconSearch(iconsToSearch, query);

  return (
    <main className="site-shell">
      <header className="site-nav">
        <div className="brand-lockup">
          <RandomBrandMark />
          <a className="wordmark" href="#top" aria-label="Skribble home">Skribble</a>
        </div>
        <nav className="nav-actions" aria-label="Main navigation">
          <a className="button button-outline nav-library" href="/library">Icon library</a>
          <a className="button button-outline nav-github" href="https://github.com/itshakemd/skribble" target="_blank" rel="noreferrer" aria-label="Skribble on GitHub">
            <img src="/api/icons/development-and-programming/git-hub" alt="" />
            <span>GitHub</span>
          </a>
          <a className="button button-outline nav-npm" href="https://www.npmjs.com/package/skribble" target="_blank" rel="noreferrer" aria-label="Skribble on npm">NPM</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1><span>Small icons.</span><em>Big character.</em></h1>
          <p>Hand-drawn icons with a human touch.</p>
          <div className="hero-actions">
            <a className="button button-lime" href="/library">Browse icons <img className="arrow-mark" src="/assets/figma/arrow-right-vector-artwork.svg" alt="" /></a>
          </div>
        </div>
        <HeroArtwork />
      </section>

      <section className="library" id="icon-library" aria-labelledby="library-title">
        <div className="library-heading">
          <div>
            <h2 id="library-title">Icon library</h2>
            <p className="library-count">1,000 icons / 26 categories</p>
          </div>
          <label className="search-box">
            <span className="search-symbol" aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search icons..." aria-label="Search icons" />
          </label>
        </div>

        <div className="icon-grid" aria-live="polite">
          {visibleIcons.length > 0 ? (
            visibleIcons.map((icon) => (
              <a key={icon.id} className={`icon-card${icon.slug === "rocket" ? " is-selected" : ""}`} href="/library" aria-label={`Browse ${icon.name} in the icon library`}>
                <IconArtwork icon={icon} />
                <span className="icon-name">{icon.slug}</span>
              </a>
            ))
          ) : (
            <p className="empty-search">No icons match “{query.trim()}”. Try another search.</p>
          )}
        </div>

        <div className="library-footer">
          <p className="results-count">{query.trim() ? `${visibleIcons.length} matches for “${query.trim()}”` : "Featured icons · Search all 1,000"}</p>
        </div>
      </section>
    </main>
  );
}


