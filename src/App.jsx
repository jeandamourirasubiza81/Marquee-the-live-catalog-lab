
import { useState } from "react";

import { AppShell } from "./components/AppShell";
import { CatalogTable } from "./components/CatalogTable";
import { CatalogToolbar } from "./components/CatalogToolbar";
import { CategoryStats } from "./components/CategoryStats";
import { EditDialog } from "./components/EditDialog";
import { ErrorNote } from "./components/ErrorNote";
import { MovieDetail } from "./components/MovieDetail";
import { MovieForm } from "./components/MovieForm";
import { PaginationBar } from "./components/PaginationBar";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { StaticPreview } from "./components/StaticPreview";

import { useCatalog } from "./state/useCatalog";
import { usePaging } from "./state/usePaging";
import { useSort } from "./state/useSort";

export default function App() {
  const {
    products,
    setProducts,
    error,
    setError
  } = useCatalog();

  const { sorted, key, choose } = useSort(products);

  const {
    page,
    setPage,
    pageCount,
    rows
  } = usePaging(sorted);

  const [editing, setEditing] = useState(null);
  const [openMovie, setOpenMovie] = useState(null);

  const loaded = Array.isArray(products);

  return (
    <AppShell>
      <SiteHeader />

      <main className="page">

        {/* Introduction */}
        <section className="intro">
          <p className="eyebrow">
            Integration lab
          </p>

          <h1>
            One hundred shows, ten per page.
          </h1>

          <p className="lede">
            The table below is static. Load the free show API,
            then page it, sort it, and open a show for the
            full poster and description.
          </p>
        </section>

        {/* Error message */}
        <ErrorNote message={error} />

        {/* Movie details */}
        <MovieDetail
          movie={openMovie}
          onClose={() => setOpenMovie(null)}
        />

        {/* Static preview */}
        {loaded ? null : (
          <StaticPreview
            onEdit={setEditing}
            onOpen={setOpenMovie}
          />
        )}

        {/* Live catalog */}
        <section className="live">

          <div className="live-head">
            <h2>
              {loaded
                ? "Live shows"
                : "Live shows wait for the request"}
            </h2>

            <CatalogToolbar
              sortKey={key}
              onChoose={choose}
            />
          </div>

          {/* Genre counts */}
          <CategoryStats movies={sorted} />

          {/* Shows table */}
          <CatalogTable
            rows={loaded ? rows : []}
            onEdit={setEditing}
            onOpen={setOpenMovie}
          />

          {/* Pagination */}
          <PaginationBar
            page={page}
            pageCount={pageCount}
            onPage={setPage}
          />

        </section>

        {/* Add new movie */}
        <MovieForm
          setMovies={setProducts}
          setError={setError}
        />

      </main>

      <SiteFooter />

      {/* Edit movie dialog */}
      <EditDialog
        movie={editing}
        onClose={() => setEditing(null)}
        setMovies={setProducts}
        setError={setError}
      />

    </AppShell>
  );
}
