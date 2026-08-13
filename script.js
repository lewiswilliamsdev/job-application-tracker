const applicationSummary = document.getElementById("total-applications-number")
const interviewSummary = document.getElementById("total-interviews-number")
const offerSummary = document.getElementById("total-offers-number")
const filterInput = document.getElementById("filter-input")
const yourApplications = document.getElementById("your-application-cards")
const currentApplication = document.getElementById("current-application")
const companyInput = document.getElementById("company-input")
const positionInput = document.getElementById("position-input")
const locationInput = document.getElementById("location-input")
const dateInput = document.getElementById("date-input")
const statusInput = document.getElementById("status-input")
const jobInput = document.getElementById("job-input")
const submitButton = document.getElementById("submit-button")

let applications = []

let editingApplicationId = null;

const submitButtonText = document.querySelector("#submit-button span");

function updateSummary() {

    console.log(applications.map(function (application) {
    return application.status;
}));

        applicationSummary.textContent = applications.length;

        const interviewApplications = applications.filter(function (application) {
            return application.status === "interview"
        });

        interviewSummary.textContent = interviewApplications.length;

        const offerApplications = applications.filter(function (application) {
            return application.status === "offer"
        });
        
        offerSummary.textContent = offerApplications.length;
    }

    function filterApplications() {
        const selectedFilter = filterInput.value

        if (selectedFilter === "all") {
            renderApplications(applications);
            return;
        }

        const filteredApplications = applications.filter(function (application) {
            return application.status === selectedFilter
        });

        renderApplications(filteredApplications);
    }

    filterInput.addEventListener("change", function () {
        filterApplications();
    });

currentApplication.addEventListener ("submit", function(event) {
    event.preventDefault();

    const companyValue = companyInput.value;
    const positionValue = positionInput.value;
    const locationValue = locationInput.value;
    const dateValue = dateInput.value;
    const statusValue = statusInput.value;
    const jobValue = jobInput.value;

    const applicationData = {
        company: companyValue,
        position: positionValue,
        location: locationValue,
        dateApplied: dateValue,
        status: statusValue,
        jobLink: jobValue
    };

    if (editingApplicationId === null) {
        const application = {
            id: Date.now(),
            ...applicationData
        };

        applications.push(application);
    } else {
        const applicationToUpdate = applications.find(function (application) {
            return application.id === editingApplicationId;
        });

        if (applicationToUpdate) {
            Object.assign(applicationToUpdate, applicationData)
        }

        editingApplicationId = null;
        submitButtonText.textContent = "Add Application"
        submitButton.classList.remove("edit-state");
    }

    filterApplications();
    currentApplication.reset();
    updateSummary();
});

function renderApplications(applicationsToRender) {
    yourApplications.innerHTML = "";

    applicationsToRender.forEach(function (application) {
        renderApplication(application);
    });
}

function getCompanyInitials(companyName) {
    const words = companyName
        .trim()
        .split(" ")
        .filter(function (word) {
            return word !== "";
        });

    if (words.length === 0) {
        return "";
    }

    const firstInitial = words[0].charAt(0);
    const lastInitial = words[words.length - 1].charAt(0);

    return `${firstInitial}${lastInitial}`.toUpperCase();
}

function renderApplication(application) {
    const applicationCard = document.createElement("div")
    applicationCard.className = "application-card"
    applicationCard.dataset.id = application.id;

    const initialsBox = document.createElement("div");
    initialsBox.className = `company-initials ${application.status}`;
    initialsBox.textContent = getCompanyInitials(application.company);

    const mainInformation = document.createElement("div");
    mainInformation.className = "main-information"

    const companyName = document.createElement("h3")
    companyName.textContent = application.company;

    const position = document.createElement("p");
    position.className = ("card-position")
    position.textContent = application.position;

    const locationContainer = document.createElement("div");
    locationContainer.className = ("location-container")

    const locationIcon = document.createElement("i");
    locationIcon.className = ("fa-solid fa-location-dot")

    const location = document.createElement("p");
    location.className = ("card-location")
    location.textContent = application.location;

    const dateInformation = document.createElement("div");
    dateInformation.className = ("date-information");

    const dateIcon = document.createElement("i");
    dateIcon.className = ("fa-regular fa-calendar-days");

    const dateApplied = document.createElement("p");
    dateApplied.textContent = `Applied on: ${application.dateApplied}`;

    const additonalInformation = document.createElement("div");
    additonalInformation.className = ("additional-information");

    const statusContainer = document.createElement("div");
    statusContainer.className = (`status-container ${application.status}`);

    const statusIcon = document.createElement("i")
    statusIcon.className = ("fa-solid fa-circle-dot")

    const status = document.createElement("span");
    status.textContent = application.status;
    status.className = `application-status ${application.status}`;

    const buttonContiainer = document.createElement("div");
    buttonContiainer.className = ("button-container");

    const editButton = document.createElement("button");
    editButton.className = ("edit-button");
    editButton.textContent = "Edit";

    const editicon = document .createElement("i");
    editicon.className = ("fa-solid fa-pencil");
    editButton.appendChild(editicon);

    const deleteButton = document.createElement("button");
    deleteButton.className = ("remove-button");
    deleteButton.textContent = ("Remove");

    const deleteIcon = document.createElement("i");
    deleteIcon.className = ("fa-regular fa-trash-can");

    deleteButton.appendChild(deleteIcon);

    applicationCard.appendChild(initialsBox);

    mainInformation.appendChild(companyName);
    mainInformation.appendChild(position);

    locationContainer.appendChild(locationIcon);
    locationContainer.appendChild(location);

    mainInformation.appendChild(locationContainer);

    applicationCard.appendChild(mainInformation);

    dateInformation.appendChild(dateIcon);
    dateInformation.appendChild(dateApplied);

    applicationCard.appendChild(dateInformation);

    statusContainer.appendChild(statusIcon);
    statusContainer.appendChild(status);

    additonalInformation.appendChild(statusContainer);

    applicationCard.appendChild(additonalInformation);

    if (application.jobLink) {
        const jobLink = document.createElement("a");
        jobLink.textContent = "View Job Link";
        jobLink.href = application.jobLink;
        jobLink.target = "_blank";
        jobLink.rel = "noopener noreferrer";

        const linkIcon = document.createElement("i")
        linkIcon.className = ("fa-solid fa-arrow-up-right-from-square")

        jobLink.appendChild(linkIcon);

        additonalInformation.appendChild(jobLink);
    };

    applicationCard.appendChild(additonalInformation);

    buttonContiainer.appendChild(editButton);
    buttonContiainer.appendChild(deleteButton);

    applicationCard.appendChild(buttonContiainer);

    yourApplications.appendChild(applicationCard);
}

    yourApplications.addEventListener ("click", function (event) {
        const clickedEditButton = event.target.closest(".edit-button");

        if (!clickedEditButton) {
            return;
        }

        const applicationCard = clickedEditButton.closest(".application-card");
        const applicationId = Number(applicationCard.dataset.id);

        const applicationToEdit = applications.find(function (application) {
            return application.id === applicationId;
        })

        if (!applicationToEdit) {
            return;
        };

        companyInput.value = applicationToEdit.company;
        positionInput.value = applicationToEdit.position;
        locationInput.value = applicationToEdit.location;
        dateInput.value = applicationToEdit.dateApplied;
        statusInput.value = applicationToEdit.status;
        jobInput.value = applicationToEdit.jobLink;

        editingApplicationId = applicationId;
        submitButtonText.textContent = "Update Application";
        submitButton.classList.add("edit-state");
        console.log(submitButton.classList)

        filterApplications();
        updateSummary();
    });

    yourApplications.addEventListener("click", function (event) {
        const clickedRemoveButton = event.target.closest(".remove-button")

        if (!clickedRemoveButton) {
            return;
        }

        const applicationCard = clickedRemoveButton.closest(".application-card");
        const applicationId = Number(applicationCard.dataset.id);

        applications = applications.filter(function (application) {
            return application.id !== applicationId;
        });

        filterApplications();
        updateSummary();
    })
