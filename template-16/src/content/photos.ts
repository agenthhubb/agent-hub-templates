/** Free-licence photos from Unsplash, loaded from its image server at the size a slot needs. */
export const photo = (id: string, width = 900, height = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=70`

export const photos = {
  departures: '1517400508447-f8dd518b86db',
  airport: '1530521954074-e64f6810b32d',
  runway: '1464037866556-6812c9d1c72e',
  wing: '1436491865332-7a61a109cc05',
  signing: '1450101499163-c8848c66ca85',
  paperwork: '1554224155-6726b3ff858f',
  contract: '1562654501-a0ccc0fc3fb1',
  writing: '1434030216411-0b793f4b4173',
  books: '1456513080510-7bf3a84b82f8',
  library: '1541339907198-e08756dedf3f',
  graduation: '1523050854058-8df90110c9f1',
  desk: '1454165804606-c3d57bc86b40',
  officeHall: '1497366216548-37526070297c',
  officeGlass: '1497366754035-f200968a6e72',
  officeLounge: '1524758631624-e2822e304c36',
}
