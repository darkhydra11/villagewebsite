const scheduleData = [
    {
        date: '2026-12-20',
        services: [
            {
                location: 'All-Saints Church',
                time: '6:30pm',
                typeofservice: 'Traditional Carol Service, with the Christmas greetings tree and refreshments afterwards',
                contact: '',
                organist: ''
            }
        ]
    },
    {
        date: '2026-12-24',
        services: [
            {
                location: 'All-Saints Church',
                time: '11:30pm',
                typeofservice: 'Midnight Communion Service. Donations will be split between Young Minds and the Make-A-Wish Foundation',
                contact: '',
                organist: ''
            }
        ]
    }
];

function formatDate(date) {

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    return date.toLocaleDateString('en-GB', options);

}


// Page title
function createTitle(titleText) {

    return `<h2>${titleText}</h2>`;

}


// Date heading
function createDateHTML(eventDate) {

    return `
        <div class="date">
            <strong>${formatDate(eventDate)}</strong>
        </div>
    `;

}


// Individual service block
function createServiceHTML(service) {

    return `
        <div class="service">

            <div class="location">
                <strong>Location:</strong> ${service.location || 'N/A'}
            </div>

            <div class="time">
                <strong>Time:</strong> ${service.time || 'N/A'}
            </div>

            <div class="typeofservice">
                <strong>Service:</strong> ${service.typeofservice || 'N/A'}
            </div>

            <div class="contact">
                <strong>Minister:</strong> ${service.contact || 'N/A'}
            </div>

            <div class="organist">
                <strong>Organist:</strong> ${service.organist || 'N/A'}
            </div>

        </div>
    `;

}


// Generic schedule renderer
function renderSchedule(containerId, title, daysAhead) {

    // Today's date
    const currentDate = new Date();

    // Reset time to midnight
    currentDate.setHours(0, 0, 0, 0);

    // End date
    const endDate = new Date(currentDate);
    endDate.setDate(currentDate.getDate() + daysAhead);

    let scheduleHTML = '<br>';
    scheduleHTML += createTitle(title);

    scheduleData.forEach(day => {

        // Convert YYYY-MM-DD into Date object
        const [year, month, dayOfMonth] = day.date.split('-').map(Number);

        const eventDate = new Date(year, month - 1, dayOfMonth);

        // Reset event time too
        eventDate.setHours(0, 0, 0, 0);

        // Check if event is within range
        if (eventDate >= currentDate && eventDate <= endDate) {

            scheduleHTML += createDateHTML(eventDate);

            day.services.forEach(service => {

                scheduleHTML += createServiceHTML(service);

            });

        }

    });

    // Display in page container
    const container = document.getElementById(containerId);

    if (container) {

        container.innerHTML = scheduleHTML;

    }

}


// Full schedule page
function displaySchedule() {

    renderSchedule(
        'schedule-container',
        "This Week's Services",
        13
    );

}


// Homepage schedule
function displayHomeSchedule() {

    renderSchedule(
        'home-schedule-container',
        "This Week's Church Services",
        6
    );

}


// Run when page loads
document.addEventListener('DOMContentLoaded', function () {

    displaySchedule();
    displayHomeSchedule();

    // Refresh every 10 minutes
    setInterval(displaySchedule, 600000);
    setInterval(displayHomeSchedule, 600000);

});