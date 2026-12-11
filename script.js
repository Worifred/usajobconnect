
const WHATSAPP_NUMBER = "447752203639";

const jobs = [
  {title:"Production Worker",employer:"Kroger",category:"Factory"},
  {title:"Manufacturing Technician",employer:"Wabtec",category:"Factory"},
  {title:"Production Operator",employer:"Honeywell",category:"Factory"},
  {title:"Food Processing Worker",employer:"J. M. Clayton Company",category:"Factory"},
  {title:"Packaging Machine Operator",employer:"Kroger",category:"Factory"},

  {title:"Warehouse Associate",employer:"Penske",category:"Warehouse"},
  {title:"Order Picker",employer:"Kroger",category:"Warehouse"},
  {title:"Forklift Operator",employer:"Penske",category:"Warehouse"},
  {title:"Inventory Assistant",employer:"Honeywell",category:"Warehouse"},
  {title:"Warehouse Packer",employer:"J. M. Clayton Company",category:"Warehouse"},

  {title:"CDL Truck Driver",employer:"Penske",category:"Truck"},
  {title:"Delivery Driver",employer:"Kroger",category:"Truck"},
  {title:"Long Distance Truck Driver",employer:"Penske",category:"Truck"},
  {title:"Fleet Driver",employer:"Wabtec",category:"Truck"},
  {title:"Transport Driver",employer:"J. M. Clayton Company",category:"Truck"},

  {title:"Retail Sales Associate",employer:"AutoZone",category:"Sales"},
  {title:"Sales Representative",employer:"Sherwin-Williams",category:"Sales"},
  {title:"Store Manager Assistant",employer:"Kroger",category:"Sales"},
  {title:"Customer Service Associate",employer:"Marriott International",category:"Sales"},
  {title:"Sales and Operations Supervisor",employer:"Penske",category:"Sales"},

  {title:"General Construction Laborer",employer:"Horseshoe Bay Resort",category:"Construction"},
  {title:"Building Maintenance Worker",employer:"Marriott International",category:"Construction"},
  {title:"Construction Equipment Operator",employer:"Wabtec",category:"Construction"},
  {title:"Electrical Maintenance Assistant",employer:"Honeywell",category:"Construction"},
  {title:"Facilities Maintenance Worker",employer:"Sugarloaf Mountain Corporation",category:"Construction"},

  {title:"Hotel Housekeeping Worker",employer:"Marriott International",category:"Hospitality"},
  {title:"Hotel Front Desk Assistant",employer:"Horseshoe Bay Resort",category:"Hospitality"},
  {title:"Kitchen Assistant",employer:"Sugarloaf Mountain Corporation",category:"Hospitality"},
  {title:"Restaurant Server",employer:"Marriott International",category:"Hospitality"},
  {title:"Resort Operations Assistant",employer:"Horseshoe Bay Resort",category:"Hospitality"}
];

const employers = [
  {name:"Kroger",industry:"Retail and food distribution"},
  {name:"Wabtec",industry:"Rail equipment and manufacturing"},
  {name:"Penske",industry:"Transportation and logistics"},
  {name:"Honeywell",industry:"Technology and manufacturing"},
  {name:"AutoZone",industry:"Automotive retail"},
  {name:"Sherwin-Williams",industry:"Paint and coatings"},
  {name:"Marriott International",industry:"Hotels and hospitality"},
  {name:"Sugarloaf Mountain Corporation",industry:"Resort and hospitality"},
  {name:"J. M. Clayton Company",industry:"Seafood processing"},
  {name:"Horseshoe Bay Resort",industry:"Resort and hospitality"}
];

// EXISTING HTML ELEMENTS
const categoryGrid = document.querySelector(".category-grid");
const employerListings = document.getElementById("employerListings");
const searchInput = document.getElementById("jobSearch");
const searchButton = document.getElementById("searchButton");
const modal = document.getElementById("applicationModal");
const applicationForm = document.getElementById("applicationForm");

let openedCategory = null;

// KEEP FEATURED JOBS HIDDEN UNTIL A CATEGORY OR SEARCH IS SELECTED
const featuredSection = document.getElementById("jobs");

if (featuredSection) {
  featuredSection.style.display = "none";
}

// CREATE THE RESULTS AREA UNDER THE CATEGORY BUTTONS
const categoryResults = document.createElement("div");
categoryResults.id = "categoryResults";
categoryResults.hidden = true;
categoryResults.style.width = "100%";

if (categoryGrid) {
  categoryGrid.insertAdjacentElement("afterend", categoryResults);
}

// DISPLAY JOBS
function displayJobs(selectedJobs, heading, description) {
  if (!categoryResults) return;

  if (selectedJobs.length === 0) {
    categoryResults.innerHTML = `
      <div class="section-heading">
        <h2>No matching jobs found</h2>
        <p>Try another job title, employer or category.</p>
      </div>
    `;

    categoryResults.hidden = false;
    return;
  }

  categoryResults.innerHTML = `
    <div class="section-heading">
      <span class="eyebrow">JOB OPPORTUNITIES</span>
      <h2>${heading}</h2>
      <p>${description}</p>
    </div>

    <div class="job-grid">
      ${selectedJobs.map(job => `
        <article class="job-card">
          <span class="job-category">${job.category}</span>

          <h3>${job.title}</h3>

          <p class="job-employer">
            <strong>Employer:</strong> ${job.employer}
          </p>

          <p class="job-location">📍 United States</p>

          <p class="sponsor-status">
            Visa Sponsorship Available
          </p>

          <button
            class="button button-primary apply-button"
            data-job="${jobs.indexOf(job)}"
            type="button"
          >
            Apply for This Job
          </button>
        </article>
      `).join("")}
    </div>
  `;

  categoryResults.hidden = false;

  categoryResults.querySelectorAll(".apply-button").forEach(button => {
    button.addEventListener("click", () => {
      openApplication(Number(button.dataset.job));
    });
  });
}

// UPDATE THE ACTIVE CATEGORY BUTTON
function updateCategoryButtons() {
  document.querySelectorAll(".category-card").forEach(button => {
    const selected = button.dataset.category === openedCategory;

    button.classList.toggle("active-category", selected);
    button.setAttribute("aria-expanded", String(selected));
  });
}

// CATEGORY BUTTONS
function toggleCategory(category) {
  if (searchInput) {
    searchInput.value = "";
  }

  if (openedCategory === category) {
    openedCategory = null;

    categoryResults.hidden = true;
    categoryResults.innerHTML = "";
  } else {
    openedCategory = category;

    const selectedJobs = jobs.filter(job =>
      job.category === category
    );

    displayJobs(
      selectedJobs,
      `${category} Jobs`,
      `${selectedJobs.length} job listings`
    );
  }

  updateCategoryButtons();
}

document.querySelectorAll(".category-card").forEach(button => {
  button.setAttribute("aria-expanded", "false");

  button.addEventListener("click", () => {
    toggleCategory(button.dataset.category);
  });
});

// SEARCH JOBS BY TITLE, EMPLOYER OR CATEGORY
function runJobSearch() {
  if (!searchInput) return;

  const searchTerm = searchInput.value.trim().toLowerCase();

  // If the search box is empty, hide results unless a category is open.
  if (searchTerm === "") {
    if (openedCategory) {
      const selectedJobs = jobs.filter(job =>
        job.category === openedCategory
      );

      displayJobs(
        selectedJobs,
        `${openedCategory} Jobs`,
        `${selectedJobs.length} job listings`
      );
    } else {
      categoryResults.hidden = true;
      categoryResults.innerHTML = "";
    }

    return;
  }

  // A search replaces the currently selected category.
  openedCategory = null;
  updateCategoryButtons();

  const matchingJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm) ||
    job.employer.toLowerCase().includes(searchTerm) ||
    job.category.toLowerCase().includes(searchTerm)
  );

  displayJobs(
    matchingJobs,
    "Search Results",
    `${matchingJobs.length} matching job listings`
  );
}

// SEARCH AS THE USER TYPES
if (searchInput) {
  searchInput.addEventListener("input", runJobSearch);

  // Allow the Enter key to run the search.
  searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      runJobSearch();
    }
  });
}

// SEARCH BUTTON
if (searchButton) {
  searchButton.addEventListener("click", runJobSearch);
}

// EMPLOYER DIRECTORY
if (employerListings) {
  employerListings.innerHTML = employers.map(employer => `
    <div class="employer-card">
      <h3>${employer.name}</h3>
      <p>${employer.industry}</p>
    </div>
  `).join("");
}

// OPEN APPLICATION FORM
function openApplication(index) {
  const job = jobs[index];

  if (!job || !modal || !applicationForm) return;

  document.getElementById("selectedJob").value = job.title;
  document.getElementById("selectedEmployer").value = job.employer;

  document.getElementById("selectedJobText").textContent =
    `${job.title} at ${job.employer}`;

  document.getElementById("formMessage").textContent = "";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

// CLOSE APPLICATION FORM
function closeApplication() {
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

const closeModalButton = document.getElementById("closeModal");
const modalBackdrop = document.getElementById("modalBackdrop");

if (closeModalButton) {
  closeModalButton.addEventListener("click", closeApplication);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener("click", closeApplication);
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeApplication();
  }
});

// APPLICATION SUBMISSION THROUGH WHATSAPP
if (applicationForm) {
  applicationForm.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(applicationForm);

    const message =
      `USA JOBCONNECT APPLICATION\n\n` +
      `Name: ${data.get("name")}\n` +
      `Email: ${data.get("email")}\n` +
      `Phone: ${data.get("phone")}\n` +
      `Country: ${data.get("country")}\n` +
      `Experience: ${data.get("experience") || "Not provided"}\n` +
      `Job: ${data.get("selectedJob")}\n` +
      `Employer: ${data.get("selectedEmployer")}`;

    const formMessage = document.getElementById("formMessage");

    if (WHATSAPP_NUMBER.trim()) {
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
        "_blank"
      );

      if (formMessage) {
        formMessage.textContent =
          "Your message is ready in WhatsApp. Please press Send.";
      }
    } else {
      if (formMessage) {
        formMessage.textContent =
          "WhatsApp is not connected yet.";
      }
    }
  });
}
