"use client";

import Link from "next/link";
import IconArtwork from "../../icon-artwork";
import RandomBrandMark from "../../random-brand-mark";
import LibraryInspector from "./library-inspector";
import { useLibraryController } from "../hooks/use-library-controller";

export default function LibraryScreen() {
  const library = useLibraryController();

  return (
    <main className="site-shell library-page">
      <header className="site-nav">
        <div className="brand-lockup">
          <RandomBrandMark />
          <Link className="wordmark" href="/" aria-label="Skribble home">Skribble</Link>
        </div>
        <nav className="nav-actions" aria-label="Main navigation">
          <a className="button button-outline nav-library" href="/library" aria-current="page">Icon library</a>
          <a className="button button-outline nav-github" href="https://github.com/itshakemd/skribble" target="_blank" rel="noreferrer" aria-label="Skribble on GitHub">
            <img src="/api/icons/development-and-programming/git-hub" alt="" />
            <span>GitHub</span>
          </a>
          <a className="button button-outline nav-npm" href="https://www.npmjs.com/package/skribble" target="_blank" rel="noreferrer" aria-label="Skribble on npm">NPM</a>
        </nav>
      </header>
      <div className="library-workspace">
        <section className="library-panel" aria-labelledby="library-title">
          <div className="library-panel-rule" />
          <div className="library-panel-content">
            <div className="library-page-heading">
              <div>
                <h1 id="library-title">Icon library</h1>
                <p>1,000 icons / 26 categories</p>
              </div>
              <label className="library-page-search">
                {library.isSearching ? <span className="search-loading-spinner" role="status" aria-label="Searching icons" /> : <span className="search-symbol" aria-hidden="true" />}
                <input value={library.query} onChange={(event) => library.updateQuery(event.target.value)} placeholder="Search icons..." aria-label="Search icons" aria-busy={library.isSearching} />
              </label>
            </div>
            <div className="library-page-categories" role="group" aria-label="Filter icons by category">
              {library.iconCategories.map((item) => (
                <button key={item} className={`category-chip${library.category === item ? " is-active" : ""}`} type="button" onClick={() => library.updateCategory(item)} aria-pressed={library.category === item}>{item}</button>
              ))}
            </div>
            <div className="library-page-grid" aria-live="polite">
              {library.displayedIcons.map((icon) => (
                <button key={icon.id} className={`icon-card${library.selectedSlug === icon.id ? " is-selected" : ""}`} type="button" onClick={() => library.selectIcon(icon)} aria-label={`Inspect ${icon.name} icon`} aria-pressed={library.selectedSlug === icon.id}>
                  <IconArtwork icon={icon} />
                  <span className="icon-name">{icon.slug}</span>
                </button>
              ))}
            </div>
            <div className="library-page-footer">
              <p>Showing {library.displayedIcons.length} of {library.visibleIcons.length}</p>
              <button className="button button-outline load-more" type="button" onClick={library.showMore} disabled={library.displayedIcons.length >= library.visibleIcons.length}>Load more</button>
            </div>
          </div>
        </section>
        <LibraryInspector icon={library.inspectedIcon} iconColor={library.iconColor} onIconColorChange={library.setIconColor} previewBackground={library.previewBackground} onBackgroundChange={library.setPreviewBackground} downloadSize={library.downloadSize} onDownloadSizeChange={library.setDownloadSize} onDownload={library.downloadIcon} downloadStatus={library.downloadStatus} />
      </div>
    </main>
  );
}


