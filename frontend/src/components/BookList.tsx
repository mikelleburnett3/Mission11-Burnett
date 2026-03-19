import { useEffect, useMemo, useState } from 'react'

type Book = {
  bookID: number
  title: string
  author: string
  publisher: string
  isbn: string
  classification: string
  category: string
  pageCount: number
  price: number
}

type PagedBooksResponse = {
  totalCount: number
  pageNumber: number
  pageSize: number
  items: Book[]
}

function formatPrice(value: number) {
  // Backend returns SQLite REAL; JSON number will be a JS number.
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)
}

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([])
  const [totalCount, setTotalCount] = useState(0)

  // Requested: 5 books per page by default.
  const [pageNumber, setPageNumber] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const totalPages = useMemo(() => {
    if (totalCount <= 0) return 1
    return Math.max(1, Math.ceil(totalCount / pageSize))
  }, [totalCount, pageSize])

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(
          `/api/books?pageNumber=${pageNumber}&pageSize=${pageSize}&sortDirection=${sortDirection}`
        )
        if (!res.ok) {
          const text = await res.text().catch(() => '')
          throw new Error(text || `Request failed: ${res.status}`)
        }

        const data = (await res.json()) as PagedBooksResponse
        if (cancelled) return

        setBooks(data.items ?? [])
        setTotalCount(data.totalCount ?? 0)
      } catch (e) {
        if (cancelled) return
        setError(e instanceof Error ? e.message : 'Failed to load books')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [pageNumber, pageSize, sortDirection])

  useEffect(() => {
    // If total pages shrinks (e.g., page size changes), clamp current page.
    if (pageNumber > totalPages) setPageNumber(1)
  }, [pageNumber, totalPages])

  function toggleSortTitle() {
    setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'))
    setPageNumber(1)
  }

  function onChangePageSize(next: number) {
    setPageSize(next)
    setPageNumber(1)
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap">
          <div className="d-flex align-items-center gap-2">
            <button className="btn btn-primary btn-sm" onClick={toggleSortTitle}>
              Sort by Title ({sortDirection.toUpperCase()})
            </button>
          </div>

          <div className="d-flex align-items-center gap-2">
            <label htmlFor="pageSize" className="form-label mb-0">
              Results per page
            </label>
            <select
              id="pageSize"
              className="form-select form-select-sm"
              value={pageSize}
              onChange={(e) => onChangePageSize(Number(e.target.value))}
              style={{ width: 140 }}
            >
              {[5, 10, 20, 50].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        <hr />

        {error ? <div className="alert alert-danger">{error}</div> : null}

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Publisher</th>
                <th>ISBN</th>
                <th>Classification</th>
                <th>Category</th>
                <th className="text-end">Page Count</th>
                <th className="text-end">Price</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="text-center">
                    <div className="spinner-border spinner-border-sm me-2" role="status" />
                    Loading...
                  </td>
                </tr>
              ) : books.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center">
                    No books found.
                  </td>
                </tr>
              ) : (
                books.map((b) => (
                  <tr key={b.bookID}>
                    <td>{b.title}</td>
                    <td>{b.author}</td>
                    <td>{b.publisher}</td>
                    <td>{b.isbn}</td>
                    <td>{b.classification}</td>
                    <td>{b.category}</td>
                    <td className="text-end">{b.pageCount}</td>
                    <td className="text-end">{formatPrice(b.price)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <div className="text-muted small">
            {totalCount === 0 ? (
              <>0 results</>
            ) : (
              <>
                Showing{' '}
                {Math.min((pageNumber - 1) * pageSize + 1, totalCount)}-{Math.min(pageNumber * pageSize, totalCount)} of{' '}
                {totalCount} books
              </>
            )}
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              className="btn btn-outline-secondary btn-sm"
              disabled={pageNumber <= 1 || loading}
              onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <span className="text-muted small">
              Page {pageNumber} of {totalPages}
            </span>
            <button
              className="btn btn-outline-secondary btn-sm"
              disabled={pageNumber >= totalPages || loading}
              onClick={() => setPageNumber((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

