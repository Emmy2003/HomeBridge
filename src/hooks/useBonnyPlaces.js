import { useState, useEffect } from 'react'

const BONNY_LOCATIONS = [
  { name: 'Finima', lat: 4.45, lng: 7.18, type: 'residential' },
  { name: 'Orosiriri', lat: 4.46, lng: 7.17, type: 'residential' },
  { name: 'Peter Odili Road', lat: 4.44, lng: 7.19, type: 'road' },
  { name: 'Aggrey Road', lat: 4.47, lng: 7.16, type: 'road' },
  { name: 'New Road', lat: 4.43, lng: 7.20, type: 'road' },
  { name: 'Finima Estate', lat: 4.455, lng: 7.185, type: 'estate' },
  { name: 'Bonny Town Centre', lat: 4.46, lng: 7.175, type: 'commercial' },
  { name: 'Oloma', lat: 4.48, lng: 7.15, type: 'residential' },
  { name: 'Dema Abbey', lat: 4.42, lng: 7.21, type: 'residential' },
  { name: 'Bundu Waterside', lat: 4.44, lng: 7.16, type: 'waterfront' },
]

export function useBonnyPlaces() {
  const [places, setPlaces] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        setIsLoading(true)
        await new Promise(r => setTimeout(r, 600))
        setPlaces(BONNY_LOCATIONS)
        setIsLoading(false)
      } catch (err) {
        setError(err.message)
        setIsLoading(false)
      }
    }
    fetchPlaces()
  }, [])

  const getNearbyPlaces = (lat, lng, radius = 2) => {
    return places.filter(place => {
      const distance = Math.sqrt(Math.pow(place.lat - lat, 2) + Math.pow(place.lng - lng, 2))
      return distance <= radius
    })
  }

  return { places, isLoading, error, getNearbyPlaces }
}

export default useBonnyPlaces
