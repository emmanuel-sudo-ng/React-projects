import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { BeatLoader } from 'react-spinners'
import { Header } from './components/header'
import { Footer } from './components/footer'
import './App.css'
const HomePage = lazy(() =>
  import('./components/home').then((m) => ({ default: m.Home }))
)
const ApodPage = lazy(() =>
  import('./components/APOD/apod').then((m) => ({ default: m.ApodPage }))
)
const EpicPage = lazy(() =>
  import('./components/EPIC/epicPage').then((m) => ({ default: m.EpicPage }))
)
const NeoWsPage = lazy(() =>
  import('./components/NeoWs/neoPage').then((m) => ({ default: m.NeoPage }))
)
const ImagePage = lazy(() =>
  import('./components/IMAGES_LIBRARY/imagePage').then((m) => ({ default: m.ImagePage }))
)
const InsightPage = lazy(() => import('./components/INSIGHTS/insight').then((m)=> ({default : m.Insight})))
const ApodDetails = lazy(() => import('./components/APOD/apodDetail').then((m) => ({default : m.ApodDetail})))
export const App = () => {
  return (
    <>
      <Header />

      <Suspense
        fallback={
          <div className="loader-center">
            <BeatLoader color="#3b82f6" />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/apods" element={<ApodPage />} />
          <Route path="/epic" element={<EpicPage />} />
          <Route path="/neo" element={<NeoWsPage />} />
          <Route path="/images" element={<ImagePage />} />
          <Route path='/insight' element = {<InsightPage />} />
          <Route path = '/apod/:id' element = {<ApodDetails/>} />
        </Routes>
      </Suspense>

      <Footer />
    </>
  )
}

export default App