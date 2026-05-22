import { themeStyles } from '../theme.js';

class SofeCourseItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      ${themeStyles}
      <style>
        :host {
          display: block;
          background-color: var(--surface-color);
          border-radius: var(--border-radius);
          box-shadow: var(--box-shadow-soft);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative; /* For the delete button */
        }
        :host(:not([is-admin])) {
            cursor: pointer;
        }
        :host(:not([is-admin]):hover) {
          transform: translateY(-5px);
          box-shadow: var(--box-shadow-lifted);
        }
        img {
            width: 100%;
            height: 200px;
            object-fit: cover;
        }
        .content {
            padding: 1.5rem;
        }
        h3 {
            color: var(--text-color);
            margin: 0 0 0.75rem 0;
            font-size: 1.6rem;
            font-weight: 600;
        }
        p {
            color: var(--text-color-secondary);
            margin: 0.25rem 0;
            font-size: 1rem;
            line-height: 1.5;
        }
        .date-container {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--text-color-secondary);
            margin-top: 1rem;
            font-size: 0.9rem;
        }
        .calendar-icon {
            display: inline-block;
            width: 16px;
            height: 16px;
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="%236c757d" class="bi bi-calendar-event" viewBox="0 0 16 16"><path d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1z"/><path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/></svg>');
            background-repeat: no-repeat;
        }
        .details-view {
          display: none; /* Hidden by default */
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
          animation: slideDown 0.4s ease-out;
        }
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        :host([expanded]) .details-view {
          display: block; /* Shown when host has 'expanded' attribute */
        }
        .details-view p {
            margin-bottom: 0.8rem;
        }
        .details-view strong {
            color: var(--text-color);
        }
        .details-view ul {
            list-style-type: disc;
            padding-inline-start: 25px;
            margin: 0;
            color: var(--text-color-secondary);
        }
        .delete-button {
            display: none; 
            position: absolute;
            top: 15px;
            right: 15px;
            background-color: var(--error-color);
            color: white;
            border: none;
            border-radius: 50%;
            width: 32px;
            height: 32px;
            cursor: pointer;
            font-size: 1.5rem;
            line-height: 32px;
            text-align: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            transition: background-color 0.3s, transform 0.2s;
            z-index: 10;
        }
        :host([is-admin]) .delete-button {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .delete-button:hover {
            background-color: #c82333;
            transform: scale(1.1);
        }
      </style>
      <img id="image" src="https://picsum.photos/400/200" alt="Course Image">
      <div class="content">
        <div class="summary-view">
          <h3 id="title"></h3>
          <p id="summary"></p>
          <div class="date-container">
              <span class="calendar-icon"></span>
              <span id="date"></span>
          </div>
        </div>
        <div class="details-view">
          <p><strong>Veranstalter:</strong> <span id="organizer"></span></p>
          <p><strong>Zeit:</strong> <span id="time"></span></p>
          <p><strong>Weitere Termine:</strong> <span id="additional-dates"></span></p>
          <div><strong>Beschreibung:</strong> <p id="description" style="margin-top: 0.25rem;"></p></div>
          <p><strong>Teilnehmer:</strong> <span id="participants"></span></p>
          <p><strong>Alter:</strong> <span id="age"></span></p>
          <p><strong>Ort:</strong> <span id="location"></span></p>
          <p><strong>Treffpunkt:</strong> <span id="meeting-point"></span></p>
          <p><strong>Kosten:</strong> <span id="cost"></span> €</p>
          <p><strong>Mitzubringen:</strong></p>
          <ul id="items-to-bring"></ul>
        </div>
      </div>
      <button class="delete-button">&times;</button>
    `;
  }

  setCourse(course) {
    this.courseId = course.id;
    this.shadowRoot.getElementById('title').textContent = course.title;
    this.shadowRoot.getElementById('summary').textContent = course.summary;
    this.shadowRoot.getElementById('date').textContent = new Date(course.date).toLocaleDateString('de-DE', {
        year: 'numeric', month: 'long', day: 'numeric'
    });
    this.shadowRoot.getElementById('image').src = `https://picsum.photos/400/200?random=${this.hashCode(course.title)}`;

    // Populate details view
    this.shadowRoot.getElementById('organizer').textContent = course.organizer;
    this.shadowRoot.getElementById('time').textContent = `${course.time.from} - ${course.time.to} Uhr`;
    this.shadowRoot.getElementById('additional-dates').textContent = course.additionalDates || 'Keine';
    this.shadowRoot.getElementById('description').textContent = course.description || 'Keine Angabe';
    this.shadowRoot.getElementById('participants').textContent = `min. ${course.participants.min}, max. ${course.participants.max}`;
    this.shadowRoot.getElementById('age').textContent = `${course.age.from} - ${course.age.to} Jahre`;
    this.shadowRoot.getElementById('location').textContent = course.location || 'Keine Angabe';
    this.shadowRoot.getElementById('meeting-point').textContent = course.meetingPoint;
    this.shadowRoot.getElementById('cost').textContent = course.cost;

    const itemsToBringList = this.shadowRoot.getElementById('items-to-bring');
    itemsToBringList.innerHTML = ''; // Clear previous items
    if (course.itemsToBring && course.itemsToBring.length > 0) {
        course.itemsToBring.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            itemsToBringList.appendChild(li);
        });
    } else {
        const li = document.createElement('li');
        li.textContent = 'Nichts Besonderes';
        itemsToBringList.appendChild(li);
    }
  }

  connectedCallback() {
      this.addEventListener('click', () => {
        if (!this.hasAttribute('is-admin')) {
            this.toggleExpand();
        }
      });

      this.shadowRoot.querySelector('.delete-button').addEventListener('click', (e) => {
          e.stopPropagation(); 
          this.dispatchEvent(new CustomEvent('delete-course', {
              detail: { courseId: this.courseId },
              bubbles: true,
              composed: true
          }));
      });
  }

  toggleExpand() {
    this.dispatchEvent(new CustomEvent('item-expanding', {
        bubbles: true,
        composed: true,
        detail: { courseId: this.courseId }
    }));
  }

  expand() {
      this.setAttribute('expanded', '');
  }

  collapse() {
      this.removeAttribute('expanded');
  }

  hashCode(str) {
    let hash = 0;
    if (!str || str.length === 0) return hash;
    for (let i = 0; i < str.length; i++) {
       const char = str.charCodeAt(i);
       hash = ((hash << 5) - hash) + char;
       hash = hash & hash; // Convert to 32bit integer
    }
    return hash;
  }
}

customElements.define('sofe-course-item', SofeCourseItem);
