import { Route, Routes } from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout'
import Home from '../pages/Home'
import About from '../pages/About'
import Explore from '../pages/Explore'
import DestinationDetail from '../pages/DestinationDetail'
import StagePage from '../pages/StagePage'
import NotFound from '../pages/NotFound'

/**
 * The full route map keeps every navigation item working. Feature routes still
 * render an honest "arriving in phase X" screen until their phase is built.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="destinations" element={<Explore />} />
        <Route path="destinations/:slug" element={<DestinationDetail />} />
        <Route
          path="hotels"
          element={
            <StagePage
              eyebrow="Stays"
              title="Stay somewhere extraordinary."
              description="Hotel discovery with price, rating, amenity, capacity and accommodation filters."
              phase="Phase 3"
              icon="bed"
            />
          }
        />
        <Route
          path="hotels/:slug"
          element={
            <StagePage
              eyebrow="Stay details"
              title="Rooms, amenities and availability."
              description="Individual property pages with room selection and booking options."
              phase="Phase 3"
              icon="bed"
            />
          }
        />
        <Route
          path="experiences"
          element={
            <StagePage
              eyebrow="Experiences"
              title="Travel that stays with you."
              description="Browse every curated experience by theme, destination and pace."
              phase="Phase 2"
              icon="sparkles"
            />
          }
        />
        <Route
          path="experiences/:slug"
          element={
            <StagePage
              eyebrow="Experience"
              title="A closer look at the journey."
              description="Full experience details, itineraries and related destinations."
              phase="Phase 2"
              icon="sparkles"
            />
          }
        />
        <Route
          path="journal/:slug"
          element={
            <StagePage
              eyebrow="Travel inspiration"
              title="Stories from the road."
              description="The complete editorial library is planned for the inspiration phase."
              phase="Phase 2"
              icon="book"
            />
          }
        />
        <Route
          path="login"
          element={
            <StagePage
              eyebrow="Your account"
              title="A home for all your journeys."
              description="Registration, secure JWT login, saved favourites and your trip dashboard arrive with authentication."
              phase="Phase 5"
              icon="lock"
            />
          }
        />
        <Route path="about" element={<About />} />
        <Route
          path="legal/:doc"
          element={
            <StagePage
              eyebrow="Legal"
              title="The details that matter."
              description="Privacy, terms and cookie information will be published here before launch. The current text is a development placeholder, not a final policy."
              phase="Pre-launch"
              icon="shield"
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
