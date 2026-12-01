// Add confirmed events here using local dates and 24-hour times.
// Fields: date, title, description, time, venue, price, contact and category.
const villageEvents = [
   {
    date: '2026-12-04',
    title: 'Film Night - Paddington in Peru',
    description: 'Doors open at 19:00, film starts at 19:30. Bar with drinks and snacks available.',
    time: '19:00',
    venue: 'Village Hall',
    price: '£7',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2027-02-05',
    title: 'Film Night - Midwinter Break',
    description: 'Doors open at 19:00, film starts at 19:30. Bar with drinks and snacks available.',
    time: '19:00',
    venue: 'Village Hall',
    price: '£7',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2027-01-31',
    title: 'Farmers Market',
    description: 'Local farmers and producers showcase their goods.',
    time: '10:00-12:00',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2026-11-30',
    title: 'Monday Meet Up / Cuppa and Chat',
    description: 'Sometimes a carpet bowls mat & or table tennis is availble aswell',
    time: '14:00-16:00',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2026-12-07',
    title: 'Monday Meet Up / Cuppa and Chat',
    description: '',
    time: '14:00-16:00',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2026-12-21',
    title: 'Monday Meet Up / Cuppa and Chat',
    description: '',
    time: '14:00-16:00',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2027-01-04',
    title: 'Monday Meet Up / Cuppa and Chat',
    description: '',
    time: '14:00-16:00',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2026-12-01',
    title: 'Yoga for Relaxation with Suzy',
    description: '',
    time: '10:00-11:00',
    venue: 'Village Hall',
    price: '£6 per session',
    contact: 'Suzy / 07548 898 775',
    category: 'village-hall',
  },
  {
    date: '2026-12-08',
    title: 'Yoga for Relaxation with Suzy',
    description: '',
    time: '10:00-11:00',
    venue: 'Village Hall',
    price: '£6 per session',
    contact: 'Suzy / 07548 898 775',
    category: 'village-hall',
  },
  {
    date: '2026-12-15',
    title: 'Yoga for Relaxation with Suzy',
    description: '',
    time: '10:00-11:00',
    venue: 'Village Hall',
    price: '£6 per session',
    contact: 'Suzy / 07548 898 775',
    category: 'village-hall',
  },
  {
    date: '2027-01-05',
    title: 'Yoga for Relaxation with Suzy',
    description: '',
    time: '10:00-11:00',
    venue: 'Village Hall',
    price: '£6 per session',
    contact: 'Suzy / 07548 898 775',
    category: 'village-hall',
  },
  {
    date: '2026-12-01',
    title: 'Circuits. To suit all ages and level of fitness',
    description: '',
    time: '13:30-14:15',
    venue: 'Village Hall',
    price: '£5 per session',
    contact: 'Michelle Bell / chellb@live.com / 07795 263 836',
    category: 'village-hall',
  },
  {
    date: '2026-12-08',
    title: 'Circuits. To suit all ages and level of fitness',
    description: '',
    time: '13:30-14:15',
    venue: 'Village Hall',
    price: '£5 per session',
    contact: 'Michelle Bell / chellb@live.com / 07795 263 836',
    category: 'village-hall',
  },
  {
    date: '2026-12-15',
    title: 'Circuits. To suit all ages and level of fitness',
    description: '',
    time: '13:30-14:15',
    venue: 'Village Hall',
    price: '£5 per session',
    contact: 'Michelle Bell / chellb@live.com / 07795 263 836',
    category: 'village-hall',
  },
  {
    date: '2027-01-05',
    title: 'Circuits. To suit all ages and level of fitness',
    description: '',
    time: '13:30-14:15',
    venue: 'Village Hall',
    price: '£5 per session',
    contact: 'Michelle Bell / chellb@live.com / 07795 263 836',
    category: 'village-hall',
  },
  {
    date: '2026-12-01',
    title: 'Table Tennis',
    description: '',
    time: '19:00-21:00',
    venue: 'Village Hall',
    price: '£4 per session',
    contact: 'John Leitch / 07742 571441',
    category: 'village-hall',
  },
  {
    date: '2026-12-08',
    title: 'Table Tennis',
    description: '',
    time: '19:00-21:00',
    venue: 'Village Hall',
    price: '£4 per session',
    contact: 'John Leitch / 07742 571441',
    category: 'village-hall',
  },
  {
    date: '2026-12-15',
    title: 'Table Tennis',
    description: '',
    time: '19:00-21:00',
    venue: 'Village Hall',
    price: '£4 per session',
    contact: 'John Leitch / 07742 571441',
    category: 'village-hall',
  },
  {
    date: '2026-12-22',
    title: 'Table Tennis',
    description: '',
    time: '19:00-21:00',
    venue: 'Village Hall',
    price: '£4 per session',
    contact: 'John Leitch / 07742 571441',
    category: 'village-hall',
  },
  {
    date: '2026-12-29',
    title: 'Table Tennis',
    description: '',
    time: '19:00-21:00',
    venue: 'Village Hall',
    price: '£4 per session',
    contact: 'John Leitch / 07742 571441',
    category: 'village-hall',
  },
  {
    date: '2027-01-05',
    title: 'Table Tennis',
    description: '',
    time: '19:00-21:00',
    venue: 'Village Hall',
    price: '£4 per session',
    contact: 'John Leitch / 07742 571441',
    category: 'village-hall',
  },
  {
    date: '2026-12-02',
    title: 'Tumbletots for Unders 5s',
    description: 'Book in advance',
    time: '09:45-13:30',
    venue: 'Village Hall',
    price: '',
    contact: 'https://www.tumbletots.com/ely/',
    category: 'village-hall',
  },
  {
    date: '2026-12-09',
    title: 'Tumbletots for Unders 5s',
    description: 'Book in advance',
    time: '09:45-13:30',
    venue: 'Village Hall',
    price: '',
    contact: 'https://www.tumbletots.com/ely/',
    category: 'village-hall',
  },
  {
    date: '2026-12-16',
    title: 'Tumbletots for Unders 5s',
    description: 'Book in advance',
    time: '09:45-13:30',
    venue: 'Village Hall',
    price: '',
    contact: 'https://www.tumbletots.com/ely/',
    category: 'village-hall',
  },
  {
    date: '2026-01-06',
    title: 'Tumbletots for Unders 5s',
    description: 'Book in advance',
    time: '09:45-13:30',
    venue: 'Village Hall',
    price: '',
    contact: 'https://www.tumbletots.com/ely/',
    category: 'village-hall',
  },
  {
    date: '2026-12-02',
    title: 'FitSteps',
    description: 'Contact Sharon for timings',
    time: 'n/a',
    venue: 'Village Hall',
    price: '£6 per session, 1st session free',
    contact: 'Sharon / sharon.haynes@gmail.com / 07930 220623',
    category: 'village-hall',
  },
  {
    date: '2026-12-09',
    title: 'FitSteps',
    description: 'Contact Sharon for timings',
    time: 'n/a',
    venue: 'Village Hall',
    price: '£6 per session, 1st session free',
    contact: 'Sharon / sharon.haynes@gmail.com / 07930 220623',
    category: 'village-hall',
  },
  {
    date: '2026-12-16',
    title: 'FitSteps',
    description: 'Contact Sharon for timings',
    time: 'n/a',
    venue: 'Village Hall',
    price: '£6 per session, 1st session free',
    contact: 'Sharon / sharon.haynes@gmail.com / 07930 220623',
    category: 'village-hall',
  },
  {
    date: '2026-01-06',
    title: 'FitSteps',
    description: 'Contact Sharon for timings',
    time: 'n/a',
    venue: 'Village Hall',
    price: '£6 per session, 1st session free',
    contact: 'Sharon / sharon.haynes@gmail.com / 07930 220623',
    category: 'village-hall',
  },
  {
    date: '2026-12-03',
    title: 'Pilates',
    description: '2 Morning sessions, contact Sarah for timings',
    time: 'n/a',
    venue: 'Village Hall',
    price: '',
    contact: 'Sarah / SF-Fit@hotmail.com / 07599 907208',
    category: 'village-hall',
  },
  {
    date: '2026-12-10',
    title: 'Pilates',
    description: '2 Morning sessions, contact Sarah for timings',
    time: 'n/a',
    venue: 'Village Hall',
    price: '',
    contact: 'Sarah / SF-Fit@hotmail.com / 07599 907208',
    category: 'village-hall',
  },
  {
    date: '2026-12-17',
    title: 'Pilates',
    description: '2 Morning sessions, contact Sarah for timings',
    time: 'n/a',
    venue: 'Village Hall',
    price: '',
    contact: 'Sarah / SF-Fit@hotmail.com / 07599 907208',
    category: 'village-hall',
  },
  {
    date: '2026-12-03',
    title: 'Children & Young Adults Dance Club 4th Dimension',
    description: '6yo and upwards / Book first',
    time: 'n/a',
    venue: 'Village Hall',
    price: '',
    contact: 'hello@4d-dance.co.uk / www.4d-dance.co.uk',
    category: 'village-hall',
  },
  {
    date: '2026-12-10',
    title: 'Children & Young Adults Dance Club 4th Dimension',
    description: '6yo and upwards / Book first',
    time: 'n/a',
    venue: 'Village Hall',
    price: '',
    contact: 'hello@4d-dance.co.uk / www.4d-dance.co.uk',
    category: 'village-hall',
  },
  {
    date: '2026-12-17',
    title: 'Children & Young Adults Dance Club 4th Dimension',
    description: '6yo and upwards / Book first',
    time: 'n/a',
    venue: 'Village Hall',
    price: '',
    contact: 'hello@4d-dance.co.uk / www.4d-dance.co.uk',
    category: 'village-hall',
  },
  {
    date: '2026-01-07',
    title: 'Children & Young Adults Dance Club 4th Dimension',
    description: '6yo and upwards / Book first',
    time: 'n/a',
    venue: 'Village Hall',
    price: '',
    contact: 'hello@4d-dance.co.uk / www.4d-dance.co.uk',
    category: 'village-hall',
  },
  {
    date: '2026-12-03',
    title: 'Dance Club / Friendly and Informal',
    description: '',
    time: '19:30',
    venue: 'Village Hall',
    price: '£2.50 per person',
    contact: 'Sue & John Dimmock / 077989 451510',
    category: 'village-hall',
  },
  {
    date: '2026-12-10',
    title: 'Dance Club / Friendly and Informal',
    description: '',
    time: '19:30',
    venue: 'Village Hall',
    price: '£2.50 per person',
    contact: 'Sue & John Dimmock / 077989 451510',
    category: 'village-hall',
  },
  {
    date: '2026-12-17',
    title: 'Dance Club / Friendly and Informal',
    description: '',
    time: '19:30',
    venue: 'Village Hall',
    price: '£2.50 per person',
    contact: 'Sue & John Dimmock / 077989 451510',
    category: 'village-hall',
  },
  {
    date: '2026-01-07',
    title: 'Dance Club / Friendly and Informal',
    description: '',
    time: '19:30',
    venue: 'Village Hall',
    price: '£2.50 per person',
    contact: 'Sue & John Dimmock / 077989 451510',
    category: 'village-hall',
  },
  {
    date: '2027-01-11',
    title: 'Parish Council Meeting',
    description: '',
    time: '19:30',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'council',
  },
  {
    date: '2027-03-08',
    title: 'Parish Council Meeting',
    description: '',
    time: '19:30',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'council',
  },
  {
    date: '2027-05-10',
    title: 'Parish Council Meeting',
    description: '',
    time: '19:30',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'council',
  },
  {
    date: '2026-12-14',
    title: 'Coffee & Carols',
    description: '',
    time: '14:00',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2027-02-27',
    title: 'Last Dance Saloon',
    description: 'Live Theatre Performance',
    time: '',
    venue: 'Village Hall',
    price: '',
    contact: '',
    category: 'village-hall',
  },
  {
    date: '2026-12-06',
    title: 'Advent 2 / Mattins(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2026-12-13',
    title: 'Advent 3 / Holy Communion(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2026-12-20',
    title: 'Advent 4 / Service of Lessons and Carols',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2026-12-25',
    title: 'Christmas Day / Christmas BCP Communion',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-01-03',
    title: 'Epiphany / Mattins(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-01-10',
    title: 'Baptism of Christ / Holy Communion(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-01-17',
    title: 'Epiphany 2 / Morning Communion(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-01-24',
    title: 'Epiphany 3 / Holy Communion(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-02-07',
    title: '1 Before Lent / Mattins(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-02-14',
    title: 'Lent 1 / Holy Communion(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-02-21',
    title: 'Lent 2 / Morning Worship',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-02-28',
    title: 'Lent 3 / Holy Communion(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-03-07',
    title: 'Mothering Sunday / Mattins(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-03-14',
    title: 'Lent 5 / Holy Communion(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-03-21',
    title: 'Palm Sunday / Morning Worship',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-03-26',
    title: 'Good Friday / Hour Beforre the Cross',
    description: '',
    time: '14:00',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  {
    date: '2027-03-28',
    title: 'Easter / Holy Communion(BCP)',
    description: '',
    time: '09:30',
    venue: 'Church',
    price: '',
    contact: '',
    category: 'church',
  },
  
];

const londonDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());
const eventsByDate = villageEvents.slice().sort((a, b) =>
  a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || '')
);

function eventList(events, includeDate = false, summaryOnly = false) {
  const list = document.createElement('ul');
  if (includeDate) list.className = 'event-list';

  function createEventDetails(event) {
    const details = document.createElement('dl');
    details.className = 'event-card-details';
    for (const [label, value] of [
      ['Description', event.description],
      ['Time', event.time],
      ['Venue', event.venue],
      ['Price', event.price],
      ['Contact', event.contact]
    ]) {
      const detail = document.createElement('div');
      detail.className = label === 'Description'
        ? 'event-card-detail event-card-detail-description'
        : 'event-card-detail';
      const term = document.createElement('dt');
      term.textContent = label;
      const description = document.createElement('dd');
      description.textContent = value === undefined || value === null ? '' : value;
      detail.append(term, description);
      details.append(detail);
    }
    return details;
  }

  for (const event of events) {
    const item = document.createElement('li');

    if (includeDate) {
      const date = new Date(event.date + 'T12:00:00');
      item.className = 'event-card';

      const dateLabel = document.createElement('time');
      dateLabel.className = 'event-card-date';
      dateLabel.dateTime = event.date;
      const day = document.createElement('span');
      day.className = 'event-card-day';
      day.textContent = date.getDate();
      const month = document.createElement('span');
      month.className = 'event-card-month';
      month.textContent = date.toLocaleDateString('en-GB', {month:'short'});
      const year = document.createElement('span');
      year.className = 'event-card-year';
      year.textContent = date.getFullYear();
      dateLabel.append(day, month, year);

      const content = document.createElement('div');
      content.className = 'event-card-content';
      const title = document.createElement('h3');
      title.textContent = event.title;
      if (summaryOnly) {
        content.append(title);
        if (event.time) {
          const time = document.createElement('p');
          time.className = 'event-card-time';
          time.textContent = event.time;
          content.append(time);
        }
      } else {
        const category = document.createElement('p');
        category.className = 'event-card-category';
        const categoryLabels = {
          'village-hall': 'Village Hall',
          church: 'Church',
          council: 'Parish Council'
        };
        category.textContent = categoryLabels[event.category] || event.category;
        content.append(category, title);
        content.append(createEventDetails(event));
      }

      item.append(dateLabel, content);
    } else {
      item.className = 'diary-event-item';
      const time = document.createElement('span');
      time.className = 'diary-event-time';
      time.textContent = event.time || '';
      const title = document.createElement('strong');
      title.className = 'diary-event-title';
      title.textContent = event.title || '';
      const venue = document.createElement('span');
      venue.className = 'diary-event-venue';
      venue.textContent = event.venue || '';
      item.append(time, title, venue);

      if (event.price !== undefined && event.price !== null && event.price !== '') {
        const price = document.createElement('span');
        price.className = 'diary-event-price';
        price.textContent = `Price: ${event.price}`;
        item.append(price);
      }
      if (event.contact) {
        const contact = document.createElement('span');
        contact.className = 'diary-event-contact';
        contact.textContent = `Contact: ${event.contact}`;
        item.append(contact);
      }
      if (event.description) {
        const description = document.createElement('span');
        description.className = 'diary-event-description';
        description.textContent = event.description;
        item.append(description);
      }
    }

    list.append(item);
  }
  return list;
}

for (const panel of document.querySelectorAll('.event-panels [role="tabpanel"]')) {
  const category = panel.id.replace('panel-', '');
  const upcoming = eventsByDate.filter(event => event.date >= londonDate && (category === 'all' || event.category === category));
  if (!upcoming.length) continue;

  const eventsByMonth = new Map();
  for (const event of upcoming) {
    const month = event.date.slice(0, 7);
    if (!eventsByMonth.has(month)) eventsByMonth.set(month, []);
    eventsByMonth.get(month).push(event);
  }

  const months = document.createElement('div');
  months.className = 'event-months';
  for (const [month, events] of eventsByMonth) {
    const section = document.createElement('section');
    const heading = document.createElement('h2');
    heading.textContent = new Date(`${month}-01T12:00:00`).toLocaleDateString('en-GB', {
      month: 'long', year: 'numeric'
    });
    section.append(heading, eventList(events, true));
    months.append(section);
  }
  panel.replaceChildren(months);
}

for (const diary of document.querySelectorAll('.diary')) {
  const days = diary.querySelector('.diary-days');
  const details = diary.querySelector('.diary-details');
  const category = diary.dataset.category || 'all';
  const today = new Date(londonDate + 'T12:00:00');
  const month = new Date(today.getFullYear(), today.getMonth(), 1);
  const matchingEvents = eventsByDate.filter(event => category === 'all' || event.category === category);

  function renderMonth() {
    days.replaceChildren();
    diary.querySelector('.diary-month').textContent = month.toLocaleDateString('en-GB', {month:'long', year:'numeric'});
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let day = 1; day <= count; day++) {
      const date = new Date(month.getFullYear(), month.getMonth(), day, 12);
      const key = date.toLocaleDateString('en-CA');
      const events = matchingEvents.filter(event => event.date === key);
      const venues = [...new Set(events.map(event => event.venue || 'Other venue'))];
      const label = date.toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = day;
      button.setAttribute('aria-label', label + (events.length ? `, ${events.length} listed at ${venues.join(' and ')}` : ''));
      if (day === 1) button.style.gridColumnStart = (date.getDay() + 6) % 7 + 1;
      if (key === londonDate) button.setAttribute('aria-current', 'date');
      if (venues.length) {
        button.classList.add('has-events');
        const dots = document.createElement('span');
        dots.className = 'diary-event-dots';
        dots.setAttribute('aria-hidden', 'true');
        for (const venue of venues) {
          const dot = document.createElement('span');
          const venueClass = venue === 'Church' ? 'church' : venue === 'Village Hall' ? 'village-hall' : 'other';
          dot.className = `diary-event-dot diary-event-dot-${venueClass}`;
          dots.append(dot);
        }
        button.append(dots);
      }
      function showDate() {
        for (const other of days.children) other.classList.toggle('active', other === button);
        const heading = document.createElement('strong');
        heading.textContent = label;
        details.replaceChildren(heading);
        if (events.length) details.append(eventList(events));
        else details.append(document.createTextNode('No events listed.'));
      }
      for (const trigger of ['mouseenter', 'focus', 'click']) button.addEventListener(trigger, showDate);
      days.append(button);
      if (day === 1 || key === londonDate) showDate();
    }
  }
  for (const [selector, step] of [['.diary-prev', -1], ['.diary-next', 1]]) {
    diary.querySelector(selector).addEventListener('click', () => {
      month.setMonth(month.getMonth() + step);
      renderMonth();
    });
  }
  renderMonth();
  if (category === 'all') diary.hidden = false;
}

for (const nextEventSection of document.querySelectorAll('.next-event[data-category]')) {
  const category = nextEventSection.dataset.category;
  const nextEvent = eventsByDate.find(event => event.date >= londonDate && event.category === category);
  if (nextEvent) {
    nextEventSection.querySelector('.next-event-content').replaceChildren(
      eventList([nextEvent], true, true)
    );
  }
}
