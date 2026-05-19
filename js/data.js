const STORAGE_KEY = 'furever_home_data';
const SESSION_KEY = 'furever_session';

const MEDICAL_STATUSES = ['Critical', 'Sick', 'In Treatment'];
const PET_STATUSES_ALLOWED = ['Available', 'Adopted', 'Critical', 'Sick', 'In Treatment'];
const PET_TYPES_ALLOWED = ['Dog', 'Cat', 'Rabbit', 'Other'];
const PAYMENT_METHODS = ['Cash', 'Bank', 'Card', 'Online'];

const DEFAULT_IMAGES = {
  Dog: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
  Cat: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80',
  Rabbit: 'https://images.unsplash.com/photo-1585110396000-77bffe2ae6b2?w=600&q=80',
  Other: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&q=80',
};

function isoDaysAgo(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function dateOnlyDaysAgo(days) {
  return isoDaysAgo(days).slice(0, 10);
}

function getSeedData() {
  return {
    users: [
      {
        id: 1,
        username: 'arshmah',
        password: '121030',
        email: 'arshmah@furever.com',
        role: 'admin',
        created_at: isoDaysAgo(90),
      },
    ],
    pets: [
      { id: 1, name: 'Bruno', image_url: DEFAULT_IMAGES.Dog, breed: 'German Shepherd', age: 3, health_status: 'Healthy', location: 'Downtown Shelter', type: 'Dog', status: 'Available', contact_info: 'shelter@furever.com', description: 'Loyal and protective. Great with families. Fully vaccinated and microchipped.', created_at: isoDaysAgo(45) },
      { id: 2, name: 'Luna', image_url: DEFAULT_IMAGES.Cat, breed: 'Persian Cat', age: 2, health_status: 'Healthy', location: 'North Wing', type: 'Cat', status: 'In Treatment', contact_info: 'north@furever.com', description: 'Rescued from busy street. Shy at first but loves quiet homes.', created_at: isoDaysAgo(40) },
      { id: 3, name: 'Rocky', image_url: DEFAULT_IMAGES.Dog, breed: 'Lab Mix', age: 5, health_status: 'Healthy', location: 'Emergency Unit', type: 'Dog', status: 'Critical', contact_info: 'emergency@furever.com', description: 'Needs urgent foster. Under 24/7 veterinary supervision after accident.', created_at: isoDaysAgo(38) },
      { id: 4, name: 'Milo', image_url: DEFAULT_IMAGES.Cat, breed: 'Siamese', age: 1, health_status: 'Healthy', location: 'East Foster Home', type: 'Cat', status: 'Adopted', contact_info: 'east@furever.com', description: 'Adopted by the Khan family. Playful and vocal kitten.', created_at: isoDaysAgo(35) },
      { id: 5, name: 'Coco', image_url: DEFAULT_IMAGES.Dog, breed: 'Beagle', age: 4, health_status: 'Healthy', location: 'South Clinic', type: 'Dog', status: 'Sick', contact_info: 'clinic@furever.com', description: 'Mild skin allergy. Responds well to medicated baths twice weekly.', created_at: isoDaysAgo(32) },
      { id: 6, name: 'Whiskers', image_url: DEFAULT_IMAGES.Cat, breed: 'Domestic Shorthair', age: 6, health_status: 'Healthy', location: 'Main Shelter', type: 'Cat', status: 'Adopted', contact_info: 'main@furever.com', description: 'Senior cat seeking calm environment. Litter trained and neutered.', created_at: isoDaysAgo(30) },
      { id: 7, name: 'Buddy', image_url: DEFAULT_IMAGES.Dog, breed: 'Golden Retriever', age: 2, health_status: 'Healthy', location: 'West Wing', type: 'Dog', status: 'In Treatment', contact_info: 'west@furever.com', description: 'Recovering from leg surgery. Gentle temperament, good with kids.', created_at: isoDaysAgo(28) },
      { id: 8, name: 'Pip', image_url: DEFAULT_IMAGES.Other, breed: 'Parakeet', age: 1, health_status: 'Healthy', location: 'Exotic Care Unit', type: 'Other', status: 'Adopted', contact_info: 'exotic@furever.com', description: 'Colorful and social bird. Comes with cage and starter kit.', created_at: isoDaysAgo(25) },
      { id: 9, name: 'Max', image_url: DEFAULT_IMAGES.Dog, breed: 'Golden Retriever', age: 4, health_status: 'Healthy', location: 'Karachi Central Shelter', type: 'Dog', status: 'Available', contact_info: '0300-1112233', description: 'Friendly outdoor dog. Loves fetch and daily walks.', created_at: isoDaysAgo(22) },
      { id: 10, name: 'Bella', image_url: DEFAULT_IMAGES.Cat, breed: 'Domestic Cat', age: 2, health_status: 'Healthy', location: 'Lahore Foster Home', type: 'Cat', status: 'Available', contact_info: '0300-2223344', description: 'Indoor cat. Calm personality, good with single owners.', created_at: isoDaysAgo(20) },
      { id: 11, name: 'Shadow', image_url: DEFAULT_IMAGES.Dog, breed: 'Husky Mix', age: 3, health_status: 'Healthy', location: 'Islamabad Rescue Unit', type: 'Dog', status: 'In Treatment', contact_info: '0300-3334455', description: 'High energy. Needs experienced owner and fenced yard.', created_at: isoDaysAgo(18) },
      { id: 12, name: 'Mittens', image_url: DEFAULT_IMAGES.Cat, breed: 'Tabby', age: 1, health_status: 'Healthy', location: 'North Wing Cattery', type: 'Cat', status: 'Available', contact_info: 'north@furever.com', description: 'Kitten trio survivor. Playful and curious.', created_at: isoDaysAgo(15) },
      { id: 13, name: 'Rex', image_url: DEFAULT_IMAGES.Dog, breed: 'Beagle', age: 5, health_status: 'Healthy', location: 'South Clinic', type: 'Dog', status: 'In Treatment', contact_info: 'clinic@furever.com', description: 'Ear infection treatment ongoing. Very food motivated.', created_at: isoDaysAgo(12) },
      { id: 14, name: 'Oreo', image_url: DEFAULT_IMAGES.Dog, breed: 'Border Collie', age: 2, health_status: 'Healthy', location: 'West Wing', type: 'Dog', status: 'Adopted', contact_info: 'west@furever.com', description: 'Smart working dog. Adopted for agility training home.', created_at: isoDaysAgo(10) },
      { id: 15, name: 'Cleo', image_url: DEFAULT_IMAGES.Cat, breed: 'Persian', age: 4, health_status: 'Healthy', location: 'Main Shelter', type: 'Cat', status: 'Adopted', contact_info: 'main@furever.com', description: 'Fluffy and affectionate. Prefers indoor life.', created_at: isoDaysAgo(8) },
      { id: 16, name: 'Tiger', image_url: DEFAULT_IMAGES.Dog, breed: 'German Shepherd', age: 6, health_status: 'Healthy', location: 'Emergency Unit', type: 'Dog', status: 'Critical', contact_info: 'emergency@furever.com', description: 'Senior dog with hip issues. Needs soft bedding and pain meds.', created_at: isoDaysAgo(6) },
      { id: 17, name: 'Nemo', image_url: DEFAULT_IMAGES.Rabbit, breed: 'Rabbit', age: 1, health_status: 'Healthy', location: 'Small Animals Unit', type: 'Rabbit', status: 'Available', contact_info: 'exotic@furever.com', description: 'Gentle rabbit. Hay diet guide provided to adopters.', created_at: isoDaysAgo(5) },
      { id: 18, name: 'Charlie', image_url: DEFAULT_IMAGES.Dog, breed: 'Poodle', age: 3, health_status: 'Healthy', location: 'Downtown Shelter', type: 'Dog', status: 'Sick', contact_info: 'shelter@furever.com', description: 'Hypoallergenic coat. Regular grooming needed.', created_at: isoDaysAgo(4) },
      { id: 19, name: 'Lily', image_url: DEFAULT_IMAGES.Cat, breed: 'Siamese', age: 2, health_status: 'Healthy', location: 'East Foster Home', type: 'Cat', status: 'Available', contact_info: 'east@furever.com', description: 'Striking blue eyes. Talkative and social.', created_at: isoDaysAgo(2) },
      { id: 20, name: 'Duke', image_url: DEFAULT_IMAGES.Dog, breed: 'Labrador', age: 5, health_status: 'Healthy', location: 'Downtown Shelter', type: 'Dog', status: 'Available', contact_info: 'shelter@furever.com', description: 'Former stray now trusting. Knows basic sit and stay.', created_at: isoDaysAgo(1) },
    ],
    donations: [
      { id: 1, donor_name: 'Ahmed Khan', email: 'ahmed@example.com', phone: '0300-1112233', amount: 5000, payment_method: 'Bank', notes: 'Monthly shelter support', donated_at: dateOnlyDaysAgo(0), created_at: isoDaysAgo(0) },
      { id: 2, donor_name: 'Sara Ali', email: 'sara@example.com', phone: null, amount: 2500, payment_method: 'Online', notes: 'Emergency fund', donated_at: dateOnlyDaysAgo(3), created_at: isoDaysAgo(3) },
      { id: 3, donor_name: 'Anonymous', email: null, phone: null, amount: 1000, payment_method: 'Cash', notes: 'In-person drop-off', donated_at: dateOnlyDaysAgo(7), created_at: isoDaysAgo(7) },
      { id: 4, donor_name: 'Fatima Noor', email: 'fatima@example.com', phone: '0300-9988776', amount: 7500, payment_method: 'Card', notes: 'Vet bills sponsorship', donated_at: dateOnlyDaysAgo(14), created_at: isoDaysAgo(14) },
    ],
    nextPetId: 21,
    nextDonationId: 5,
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const seed = getSeedData();
  saveStore(seed);
  return seed;
}

function saveStore(store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    user_id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
  }));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function getCurrentUser(store) {
  const session = getSession();
  if (!session) return null;
  return store.users.find((u) => u.id === session.user_id) || null;
}

function isMedicalStatus(status) {
  return MEDICAL_STATUSES.includes(status);
}

function donationStats(donations) {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  let totalAmount = 0;
  let monthAmount = 0;
  donations.forEach((d) => {
    totalAmount += Number(d.amount) || 0;
    const donated = new Date(d.donated_at);
    if (donated >= monthStart) monthAmount += Number(d.amount) || 0;
  });
  const monthCount = donations.filter((d) => new Date(d.donated_at) >= monthStart).length;
  return {
    total_amount: totalAmount,
    total_count: donations.length,
    month_amount: monthAmount,
    month_count: monthCount,
  };
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const FurEverAPI = {
  async request(file, method, body, query, isForm) {
    await new Promise((r) => setTimeout(r, 40));
    const store = loadStore();

    switch (file) {
      case 'session.php':
        return this.session(method, store);
      case 'logout.php':
        clearSession();
        return { success: true };
      case 'check.php':
        return { success: true, php: false, database: true, database_error: null, session: !!getSession() };
      case 'login.php':
        return this.login(body, store);
      case 'profile.php':
        return this.profile(method, body, store);
      case 'pets.php':
        return this.pets(method, body, query, store, isForm);
      case 'donations.php':
        return this.donations(method, body, store);
      case 'dashboard.php':
        return this.dashboard(store);
      case 'analytics.php':
        return this.analytics(store);
      default:
        return { success: false, message: 'Not found.' };
    }
  },

  session(method, store) {
    const user = getCurrentUser(store);
    if (!user) {
      return { success: true, logged_in: false };
    }
    return {
      success: true,
      logged_in: true,
      user: { id: user.id, username: user.username, email: user.email, role: user.role },
    };
  },

  login(body, store) {
    const username = (body.username || '').trim();
    const password = body.password || '';
    const user = store.users.find((u) => u.username === username && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid username or password.' };
    }
    setSession(user);
    return { success: true, message: 'Login successful.' };
  },

  profile(method, body, store) {
    const user = getCurrentUser(store);
    if (!user) return { success: false, message: 'Unauthorized', logged_in: false };

    if (method === 'GET') {
      return {
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
          created_at: user.created_at,
        },
      };
    }

    const username = (body.username || '').trim();
    const email = (body.email || '').trim();
    const password = body.password || '';
    const confirm = body.confirm_password || '';

    if (!username || !email) {
      return { success: false, message: 'Username and email are required.' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { success: false, message: 'Invalid email address.' };
    }
    if (password && password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters.' };
    }
    if (password && password !== confirm) {
      return { success: false, message: 'Passwords do not match.' };
    }
    const taken = store.users.find((u) => u.username === username && u.id !== user.id);
    if (taken) {
      return { success: false, message: 'Username already taken.' };
    }

    user.username = username;
    user.email = email;
    if (password) user.password = password;
    saveStore(store);
    setSession(user);
    return { success: true, message: 'Profile updated successfully.' };
  },

  pets(method, body, query, store, isForm) {
    const user = getCurrentUser(store);
    if (!user) return { success: false, message: 'Unauthorized' };

    if (method === 'GET') {
      if (query.id) {
        const pet = store.pets.find((p) => p.id === Number(query.id));
        if (!pet) return { success: false, message: 'Pet not found.' };
        return { success: true, pet };
      }
      const pets = [...store.pets].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      return { success: true, pets };
    }

  return this.petsPost(body, store, isForm);
  },

  async petsPost(body, store, isForm) {
    const action = (body.action || '').trim();

    if (action === 'update_status') {
      const id = Number(body.id);
      const status = (body.status || '').trim();
      const pet = store.pets.find((p) => p.id === id);
      if (!pet) return { success: false, message: 'Invalid pet id.' };
      if (!PET_STATUSES_ALLOWED.includes(status)) {
        return { success: false, message: 'Invalid status selected.' };
      }
      pet.status = status;
      saveStore(store);
      return { success: true, message: 'Status updated to ' + status + '.', status };
    }

    if (action === 'delete') {
      const id = Number(body.id);
      const idx = store.pets.findIndex((p) => p.id === id);
      if (idx === -1) return { success: false, message: 'Invalid pet id.' };
      store.pets.splice(idx, 1);
      saveStore(store);
      return { success: true, message: 'Pet record removed.' };
    }

    if (action === 'update') {
      const id = Number(body.id);
      const pet = store.pets.find((p) => p.id === id);
      if (!pet) return { success: false, message: 'Pet not found.' };
      const err = this.validatePetFields(body);
      if (err) return { success: false, message: err };
      if (!PET_TYPES_ALLOWED.includes(body.type)) {
        return { success: false, message: 'Invalid pet type.' };
      }
      pet.name = body.name.trim();
      pet.breed = body.breed.trim();
      pet.age = Number(body.age) || 0;
      pet.location = body.location.trim();
      pet.type = body.type;
      pet.contact_info = body.contact_info.trim();
      pet.description = (body.description || '').trim();
      if (body.health_status) pet.health_status = body.health_status.trim();
      if (isForm && body.pet_image instanceof File && body.pet_image.size > 0) {
        pet.image_url = await fileToDataUrl(body.pet_image);
      }
      saveStore(store);
      return { success: true, message: 'Stray record updated successfully!', id, image_url: pet.image_url };
    }

    if (action === 'create') {
      const err = this.validatePetFields(body);
      if (err) return { success: false, message: err };
      const type = body.type || 'Dog';
      if (!PET_TYPES_ALLOWED.includes(type)) {
        return { success: false, message: 'Invalid pet type.' };
      }
      let imageUrl = (body.image_url || '').trim();
      if (isForm && body.pet_image instanceof File && body.pet_image.size > 0) {
        imageUrl = await fileToDataUrl(body.pet_image);
      } else if (!imageUrl) {
        imageUrl = DEFAULT_IMAGES[type] || DEFAULT_IMAGES.Dog;
      }
      const pet = {
        id: store.nextPetId++,
        name: body.name.trim(),
        image_url: imageUrl,
        breed: body.breed.trim(),
        age: Number(body.age) || 0,
        health_status: (body.health_status || 'Healthy').trim(),
        location: body.location.trim(),
        type,
        status: 'Available',
        contact_info: body.contact_info.trim(),
        description: (body.description || '').trim(),
        created_at: new Date().toISOString(),
      };
      store.pets.push(pet);
      saveStore(store);
      return { success: true, message: 'Stray registered successfully!', id: pet.id, image_url: pet.image_url };
    }

    return { success: false, message: 'Unknown action.' };
  },

  validatePetFields(body) {
    const name = (body.name || '').trim();
    const breed = (body.breed || '').trim();
    const location = (body.location || '').trim();
    const contact = (body.contact_info || '').trim();
    if (!name || !breed || !location || !contact) {
      return 'Please fill all required fields.';
    }
    return null;
  },

  donations(method, body, store) {
    const user = getCurrentUser(store);
    if (!user) return { success: false, message: 'Unauthorized' };

    if (method === 'GET') {
      const donations = [...store.donations].sort((a, b) => {
        const d = (b.donated_at || '').localeCompare(a.donated_at || '');
        return d !== 0 ? d : b.id - a.id;
      });
      return { success: true, donations, stats: donationStats(donations) };
    }

    const action = (body.action || '').trim();

    if (action === 'delete') {
      const id = Number(body.id);
      const idx = store.donations.findIndex((d) => d.id === id);
      if (idx === -1) return { success: false, message: 'Invalid donation id.' };
      store.donations.splice(idx, 1);
      saveStore(store);
      return { success: true, message: 'Donation record removed.' };
    }

    const donorName = (body.donor_name || '').trim();
    const amount = Number(body.amount);
    const paymentMethod = body.payment_method || 'Cash';
    const donatedAt = (body.donated_at || '').trim();

    if (!donorName) return { success: false, message: 'Donor name is required.' };
    if (!(amount > 0)) return { success: false, message: 'Amount must be greater than zero.' };
    if (!PAYMENT_METHODS.includes(paymentMethod)) {
      return { success: false, message: 'Invalid payment method.' };
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(donatedAt)) {
      return { success: false, message: 'Valid donation date is required.' };
    }

    if (action === 'update') {
      const id = Number(body.id);
      const row = store.donations.find((d) => d.id === id);
      if (!row) return { success: false, message: 'Invalid donation id.' };
      row.donor_name = donorName;
      row.email = (body.email || '').trim() || null;
      row.phone = (body.phone || '').trim() || null;
      row.amount = amount;
      row.payment_method = paymentMethod;
      row.notes = (body.notes || '').trim();
      row.donated_at = donatedAt;
      saveStore(store);
      return { success: true, message: 'Donation updated successfully.' };
    }

    if (action === 'create') {
      const row = {
        id: store.nextDonationId++,
        donor_name: donorName,
        email: (body.email || '').trim() || null,
        phone: (body.phone || '').trim() || null,
        amount,
        payment_method: paymentMethod,
        notes: (body.notes || '').trim(),
        donated_at: donatedAt,
        created_at: new Date().toISOString(),
      };
      store.donations.push(row);
      saveStore(store);
      return { success: true, message: 'Donation recorded successfully!', id: row.id };
    }

    return { success: false, message: 'Unknown action.' };
  },

  dashboard(store) {
    const user = getCurrentUser(store);
    if (!user) return { success: false, message: 'Unauthorized' };

    const pets = store.pets;
    const stats = {
      total_rescued: pets.length,
      available: pets.filter((p) => p.status === 'Available').length,
      adopted: pets.filter((p) => p.status === 'Adopted').length,
      critical_cases: pets.filter((p) => isMedicalStatus(p.status)).length,
    };
    const recent = [...pets]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 5);
    return { success: true, stats, recent };
  },

  analytics(store) {
    const user = getCurrentUser(store);
    if (!user) return { success: false, message: 'Unauthorized' };

    const pets = store.pets;
    const byType = {
      Dog: pets.filter((p) => p.type === 'Dog').length,
      Cat: pets.filter((p) => p.type === 'Cat').length,
      Rabbit: pets.filter((p) => p.type === 'Rabbit').length,
      Other: pets.filter((p) => p.type === 'Other').length,
    };
    const total = Math.max(1, byType.Dog + byType.Cat + byType.Rabbit + byType.Other);
    const categoryPct = {
      dog: Math.round((byType.Dog / total) * 100),
      cat: Math.round((byType.Cat / total) * 100),
      rabbit: Math.round((byType.Rabbit / total) * 100),
      other: Math.round((byType.Other / total) * 100),
    };
    const adopted = pets.filter((p) => p.status === 'Adopted');
    const medical = pets.filter((p) => isMedicalStatus(p.status));

    return {
      success: true,
      by_type: byType,
      category_pct: categoryPct,
      available: pets.filter((p) => p.status === 'Available').length,
      adopted_count: adopted.length,
      adopted,
      medical_emergency: medical,
    };
  },
};
