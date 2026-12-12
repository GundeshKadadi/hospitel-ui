export type Doctor = {
  id: number;
  name: string;
  specialty: string;
  qualification: string;
  experience: number;
  fee: number;
  rating: number;
  reviews: number;
  availability: string;
  initials: string;
  color: string;
  availableToday: boolean;
};

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    specialty: "Cardiology",
    qualification: "MBBS, MD, DM Cardiology",
    experience: 12,
    fee: 800,
    rating: 4.9,
    reviews: 128,
    availability: "Today, 10:30 AM",
    initials: "AS",
    color: "bg-rose-50 text-rose-700",
    availableToday: true,
  },
  {
    id: 2,
    name: "Dr. Rahul Mehta",
    specialty: "General Medicine",
    qualification: "MBBS, MD General Medicine",
    experience: 9,
    fee: 500,
    rating: 4.8,
    reviews: 96,
    availability: "Today, 2:00 PM",
    initials: "RM",
    color: "bg-blue-50 text-blue-700",
    availableToday: true,
  },
  {
    id: 3,
    name: "Dr. Priya Nair",
    specialty: "Dermatology",
    qualification: "MBBS, MD Dermatology",
    experience: 8,
    fee: 650,
    rating: 4.9,
    reviews: 114,
    availability: "Tomorrow, 11:00 AM",
    initials: "PN",
    color: "bg-violet-50 text-violet-700",
    availableToday: false,
  },
  {
    id: 4,
    name: "Dr. Arjun Reddy",
    specialty: "Orthopedics",
    qualification: "MBBS, MS Orthopedics",
    experience: 15,
    fee: 700,
    rating: 4.7,
    reviews: 87,
    availability: "Today, 4:30 PM",
    initials: "AR",
    color: "bg-amber-50 text-amber-700",
    availableToday: true,
  },
  {
    id: 5,
    name: "Dr. Sneha Kapoor",
    specialty: "Pediatrics",
    qualification: "MBBS, MD Pediatrics",
    experience: 10,
    fee: 600,
    rating: 4.8,
    reviews: 103,
    availability: "Tomorrow, 9:30 AM",
    initials: "SK",
    color: "bg-teal-50 text-teal-700",
    availableToday: false,
  },
  {
    id: 6,
    name: "Dr. Vikram Rao",
    specialty: "Neurology",
    qualification: "MBBS, DM Neurology",
    experience: 14,
    fee: 900,
    rating: 4.9,
    reviews: 142,
    availability: "Today, 12:00 PM",
    initials: "VR",
    color: "bg-indigo-50 text-indigo-700",
    availableToday: true,
  },
];

export const doctorSpecialties = [
  "All Specialties",
  ...Array.from(new Set(doctors.map((doctor) => doctor.specialty))),
];

export function getDoctorById(id: string | number) {
  return doctors.find((doctor) => doctor.id === Number(id));
}