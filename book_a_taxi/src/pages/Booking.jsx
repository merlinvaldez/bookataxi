import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const defaultFormState = {
  fullName: '',
  email: '',
  phone: '',
  pickupAddress: '',
  dropoffAddress: '',
  pickupDate: '',
  pickupTime: '',
  serviceType: '',
  passengers: '1',
  notes: '',
}

const serviceOptions = [
  { label: 'Select a service', value: '' },
  { label: 'City Ride', value: 'city' },
  { label: 'Airport Transfer', value: 'airport' },
  { label: 'Corporate Travel', value: 'corporate' },
  { label: 'Event Shuttle', value: 'event' },
  { label: 'Accessible Transport', value: 'accessible' },
]

const Booking = () => {
  const [formData, setFormData] = useState(defaultFormState)
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')

  const passengerOptions = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) => ({
        label: `${index + 1} ${index === 0 ? 'Passenger' : 'Passengers'}`,
        value: String(index + 1),
      })),
    [],
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validateForm = () => {
    const nextErrors = {}

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please provide the rider\'s full name.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required so we can send your confirmation.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required for driver updates.'
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Enter a valid phone number with at least 10 digits.'
    }

    if (!formData.pickupAddress.trim()) {
      nextErrors.pickupAddress = 'Let us know where to pick you up.'
    }

    if (!formData.dropoffAddress.trim()) {
      nextErrors.dropoffAddress = 'Let us know your destination.'
    }

    if (!formData.pickupDate) {
      nextErrors.pickupDate = 'Choose a pickup date.'
    }

    if (!formData.pickupTime) {
      nextErrors.pickupTime = 'Choose a pickup time.'
    }

    if (!formData.serviceType) {
      nextErrors.serviceType = 'Select the service that fits your ride.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm()

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatusMessage('')
      return
    }

    setErrors({})
    setStatusMessage(
      'Thanks for booking with Book_A_Taxi! A ride specialist will contact you shortly to confirm the details.',
    )
    setFormData(defaultFormState)
  }

  return (
    <section className="page booking-page">
      <div className="booking-hero">
        <span className="booking-hero__badge">Glow Mode Enabled</span>
        <h1>Book Your Ride</h1>
        <p>
          Set your pickup, choose your vibe, and we will pair you with a nearby
          pro driver wearing our signature gradient. Schedule ahead or hop in now.
        </p>
        <ul>
          <li>Live ride tracking once your driver is en route</li>
          <li>Split fares and share trips instantly with friends</li>
          <li>Complimentary wait time buffer for airport pickups</li>
        </ul>
      </div>

      <form className="booking-form" noValidate onSubmit={handleSubmit}>
        <div className="form-grid">
          <label htmlFor="fullName">
            Full Name
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              required
            />
            {errors.fullName && (
              <span className="error" id="fullName-error">
                {errors.fullName}
              </span>
            )}
          </label>

          <label htmlFor="email">
            Email
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              required
            />
            {errors.email && (
              <span className="error" id="email-error">
                {errors.email}
              </span>
            )}
          </label>

          <label htmlFor="phone">
            Phone Number
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              placeholder="e.g. (555) 123-4567"
              required
            />
            {errors.phone && (
              <span className="error" id="phone-error">
                {errors.phone}
              </span>
            )}
          </label>

          <label htmlFor="serviceType">
            Service Type
            <select
              id="serviceType"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              aria-invalid={Boolean(errors.serviceType)}
              aria-describedby={
                errors.serviceType ? 'serviceType-error' : undefined
              }
              required
            >
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.serviceType && (
              <span className="error" id="serviceType-error">
                {errors.serviceType}
              </span>
            )}
          </label>

          <label htmlFor="pickupAddress" className="form-grid__wide">
            Pickup Address
            <input
              id="pickupAddress"
              name="pickupAddress"
              type="text"
              value={formData.pickupAddress}
              onChange={handleChange}
              aria-invalid={Boolean(errors.pickupAddress)}
              aria-describedby={
                errors.pickupAddress ? 'pickupAddress-error' : undefined
              }
              required
            />
            {errors.pickupAddress && (
              <span className="error" id="pickupAddress-error">
                {errors.pickupAddress}
              </span>
            )}
          </label>

          <label htmlFor="dropoffAddress" className="form-grid__wide">
            Drop-off Address
            <input
              id="dropoffAddress"
              name="dropoffAddress"
              type="text"
              value={formData.dropoffAddress}
              onChange={handleChange}
              aria-invalid={Boolean(errors.dropoffAddress)}
              aria-describedby={
                errors.dropoffAddress ? 'dropoffAddress-error' : undefined
              }
              required
            />
            {errors.dropoffAddress && (
              <span className="error" id="dropoffAddress-error">
                {errors.dropoffAddress}
              </span>
            )}
          </label>

          <label htmlFor="pickupDate">
            Pickup Date
            <input
              id="pickupDate"
              name="pickupDate"
              type="date"
              value={formData.pickupDate}
              onChange={handleChange}
              aria-invalid={Boolean(errors.pickupDate)}
              aria-describedby={errors.pickupDate ? 'pickupDate-error' : undefined}
              required
            />
            {errors.pickupDate && (
              <span className="error" id="pickupDate-error">
                {errors.pickupDate}
              </span>
            )}
          </label>

          <label htmlFor="pickupTime">
            Pickup Time
            <input
              id="pickupTime"
              name="pickupTime"
              type="time"
              value={formData.pickupTime}
              onChange={handleChange}
              aria-invalid={Boolean(errors.pickupTime)}
              aria-describedby={errors.pickupTime ? 'pickupTime-error' : undefined}
              required
            />
            {errors.pickupTime && (
              <span className="error" id="pickupTime-error">
                {errors.pickupTime}
              </span>
            )}
          </label>

          <label htmlFor="passengers">
            Passengers
            <select
              id="passengers"
              name="passengers"
              value={formData.passengers}
              onChange={handleChange}
            >
              {passengerOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label htmlFor="notes" className="form-grid__wide">
            Notes for Your Driver (optional)
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              placeholder="Share helpful details like gate codes or luggage needs."
            />
          </label>
        </div>

        <div className="booking-form__footer">
          <button className="button button--primary" type="submit">
            Submit Booking Request
          </button>
          <p>
            Need recurring rides for your team?{' '}
            <Link className="booking-form__link" to="/services">
              Explore corporate plans
            </Link>
          </p>
        </div>
      </form>

      {statusMessage && <p className="status-message">{statusMessage}</p>}
    </section>
  )
}

export default Booking
