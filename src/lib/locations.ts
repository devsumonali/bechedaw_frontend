const dhakaAreas = [
    'Badda', 'Banani', 'Banasree', 'Bashundhara', 'Dhanmondi', 'Farmgate', 'Gulshan', 'Khilgaon',
    'Lalbagh', 'Mirpur', 'Mohakhali', 'Mohammadpur', 'Motijheel', 'Old Dhaka', 'Rampura', 'Savar',
    'Tejgaon', 'Uttara', 'Wari',
];

const districts = [
    'Bagerhat', 'Bandarban', 'Barguna', 'Barishal', 'Bhola', 'Bogura', 'Brahmanbaria', 'Chandpur',
    'Chapainawabganj', 'Chattogram', 'Chuadanga', "Cox's Bazar", 'Cumilla', 'Dinajpur', 'Faridpur',
    'Feni', 'Gaibandha', 'Gazipur', 'Gopalganj', 'Habiganj', 'Jamalpur', 'Jashore', 'Jhalokathi',
    'Jhenaidah', 'Joypurhat', 'Khagrachhari', 'Khulna', 'Kishoreganj', 'Kurigram', 'Kushtia',
    'Lakshmipur', 'Lalmonirhat', 'Madaripur', 'Magura', 'Manikganj', 'Meherpur', 'Moulvibazar',
    'Munshiganj', 'Mymensingh', 'Naogaon', 'Narail', 'Narayanganj', 'Narsingdi', 'Natore',
    'Netrokona', 'Nilphamari', 'Noakhali', 'Pabna', 'Panchagarh', 'Patuakhali', 'Pirojpur',
    'Rajbari', 'Rajshahi', 'Rangamati', 'Rangpur', 'Satkhira', 'Shariatpur', 'Sherpur',
    'Sirajganj', 'Sunamganj', 'Sylhet', 'Tangail', 'Thakurgaon',
];

/** Places a seller can choose for a listing, as [saved value, text shown]. */
export const locationGroups: Array<{ label: string; options: Array<[string, string]> }> = [
    { label: 'Dhaka', options: dhakaAreas.map((area) => [`${area}, Dhaka`, `Dhaka — ${area}`]) },
    { label: 'Other districts', options: districts.map((district) => [district, district]) },
];
