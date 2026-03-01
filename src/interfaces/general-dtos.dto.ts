export interface Guest {
	id: string
	name: string
	email: string
	phone: string
	document?: string
	createdAt: Date
	updatedAt: Date
}

export interface Accommodation {
	id: string
	name: string
	description?: string
	capacity: number
	basePrice: number
	active: boolean
	createdAt: Date
	updatedAt: Date
}

export interface Reservation {
	id: string
	guestId: string
	accomodationId: string
	checkIn: string
	checkOut: string
	status: ReservationStatus
	totalPrice: number
	createdAt: Date
	updatedAt: Date
}

export type ReservationStatus = 'PENDIND' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED'

export interface Availability {
	id: string
	accommodationId: string
	date: Date
	isAvailable: boolean
}

export interface Payment {
	id: string
	reservationId: string
	amount: number
	method: PaymentMethod
	status: PaymentStatus
	createdAt: Date
}

export type PaymentMethod = 'PIX' | 'CREDIT_CARD' | 'CASH'

export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED'

export interface User {
	id: string
	name: string
	email: string
	password: string
	role: UserRole
	active: boolean
	createdAt: Date
}

export type UserRole = 'ADMIN' | 'RECEPTION' | 'MANAGER'

export interface AccomodationBlock {
	id: string
	accommodationId: string
	startDate: Date
	endDate: Date
	reason?: string
}