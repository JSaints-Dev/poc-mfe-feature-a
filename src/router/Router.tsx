import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import { ProtectedRoute } from '@app/components/ProtectedRoute/ProtectedRoute'

const FeatureAHome = lazy(() => import('@app/pages/FeatureAHome/FeatureAHome').then((m) => ({ default: m.FeatureAHome })))
const PageA1       = lazy(() => import('@app/pages/PageA1/PageA1').then((m) => ({ default: m.PageA1 })))
const PageA2       = lazy(() => import('@app/pages/PageA2/PageA2').then((m) => ({ default: m.PageA2 })))

export function Router() {
  return (
    <BrowserRouter basename="/feature-a">
      <Suspense fallback={<div>Carregando...</div>}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/"        element={<FeatureAHome />} />
            <Route path="/page-a1" element={<PageA1 />} />
            <Route path="/page-a2" element={<PageA2 />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
