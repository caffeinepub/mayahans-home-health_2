# MAYAHANS Home Health

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add

**Home / Landing Page**
- Hero with MAYAHANS branding, tagline, and CTA
- Services overview grid: E Medical Consultation, Yoga & Wellness Retreat, Physiotherapy, Home Nurse, Personal Trainer & Diet, Post Surgery Care, Palliative Care, Elderly Care, Medical Equipments, Medical Event Planning & Management Services
- All India coverage section with city-wise contact numbers:
  - Delhi: 8171516377, 9289480236
  - Noida/NCR: 8171516377, 7017086313
  - Chandigarh: 9915522626
  - Gurgaon: 7017086313
  - Patna: 8171516377
  - All India: 8171516377
- Addresses section (Patna, Moradabad, Gurgaon)

**Service Pages**
- Individual detail page for each of the 10 home health services
- Medical Event Planning & Management Services page with sub-section for Wedding Planner (by Shanti Gera Film City & Kratav Arora Digital Media):
  - Services: Planning, Photography, Decor, Digital Marketing, DJ Player, Anchor, Makeup Artist
  - All India availability
  - Karnal Market Head: Priyanka Ghosh - 7011526263
  - All India: 9897529183, 9219842154

**Booking Page (Clients)**
- Clients can browse and book any service
- Service selection dropdown
- Location/city selection
- Preferred date & time
- Patient/client details form
- Professional fees displayed in Indian Rupees (INR)
- Booking confirmation flow
- Booking status tracking

**Professional Registration Page**
- Professionals can register to offer services
- Fields: Name, specialization/service category, city, qualifications, experience, contact, fees (INR), bio
- Admin review/approval workflow

**Franchise Opportunity Page**
- Information about franchise opportunities with MAYAHANS
- Enquiry form: Name, city, investment capacity, contact

**Blog Page**
- Public blog listing page
- Individual blog post page
- Admin and professionals can write/publish blogs
- Blog categories aligned with services

**Admin Dashboard**
- Manage bookings (view, update status)
- Manage professional registrations (approve/reject)
- Manage blog posts (create, edit, publish, delete)
- View franchise enquiries

### Modify
None (new project)

### Remove
None (new project)

## Implementation Plan

**Backend (Motoko)**
- User roles: client, professional, admin
- Services catalog with fees in INR
- Booking entity: clientId, serviceId, location, dateTime, status, fees
- Professional profile entity: name, service, city, qualifications, fees, status (pending/approved)
- Blog post entity: title, content, author, category, publishedAt, status (draft/published)
- Franchise enquiry entity: name, city, investment, contact, createdAt
- CRUD operations for all entities
- Role-based access: admin can approve professionals and manage content

**Frontend Pages**
1. Home/Landing
2. Services listing
3. Individual service detail
4. Medical Event & Wedding Planning page (separate sub-page)
5. Booking page (client)
6. My Bookings (client dashboard)
7. Professional Registration
8. Franchise Opportunity
9. Blog listing
10. Blog post detail
11. Admin dashboard (bookings, professionals, blogs, franchise enquiries)
12. Login/Auth pages
