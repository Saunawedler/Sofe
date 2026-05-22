
class SofeCourseItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: #ffffff;
          border-radius: 12px;
          box-shadow: 0 8px 16px rgba(0,0,0,0.1);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        :host(:hover) {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.15);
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
            color: var(--primary-color, #333);
            margin: 0 0 0.75rem 0;
            font-size: 1.5rem;
        }
        p {
            color: #666;
            margin: 0.25rem 0;
            font-size: 1rem;
            line-height: 1.5;
        }
        .date-container {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #888;
            margin-top: 1rem;
            font-size: 0.9rem;
        }
        .calendar-icon {
            display: inline-block;
            width: 16px;
            height: 16px;
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-calendar" viewBox="0 0 16 16"><path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/></svg>');
            background-repeat: no-repeat;
        }
      </style>
      <img id="image" src="https://picsum.photos/400/200" alt="Course Image">
      <div class="content">
        <h3 id="title"></h3>
        <p id="description"></p>
        <div class="date-container">
            <span class="calendar-icon"></span>
            <span id="date"></span>
        </div>
      </div>
    `;
  }

  setCourse(course) {
    this.shadowRoot.getElementById('title').textContent = course.title;
    this.shadowRoot.getElementById('description').textContent = course.description;
    this.shadowRoot.getElementById('date').textContent = new Date(course.date).toLocaleDateString('de-DE', {
        year: 'numeric', month: 'long', day: 'numeric'
    });
    this.shadowRoot.getElementById('image').src = `https://picsum.photos/400/200?random=${this.hashCode(course.title)}`;
  }

  hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
       const char = str.charCodeAt(i);
       hash = ((hash << 5) - hash) + char;
       hash = hash & hash; // Convert to 32bit integer
    }
    return hash;
  }
}

customElements.define('sofe-course-item', SofeCourseItem);
