
/* ==========================================
   TECHFIX - COMPUTER TROUBLESHOOTING GUIDE
   4 Categories | 80 Problems | Step Solutions
========================================== */

const guides = {

hardware: {
    title: "Hardware Troubleshooting",
    description: "20 common hardware problems with practical solutions.",
    icon: "fa-microchip",
    problems: [

["Computer Not Turning On", [
"Check that the power cable is firmly connected to the computer and wall socket.",
"Test the wall socket with another working electrical device.",
"For laptops, connect the correct charger and check the charging indicator.",
"Disconnect unnecessary USB devices and try starting the computer again.",
"If there is still no response, ask a technician to inspect the power supply or motherboard."
]],

["Keyboard Not Working", [
"Disconnect the keyboard and reconnect it properly.",
"Try another USB port on the computer.",
"For wireless keyboards, replace the batteries and check the receiver.",
"Open Device Manager and check the keyboard driver status.",
"Update or reinstall the keyboard driver and restart Windows."
]],

["Mouse Not Working", [
"Reconnect the mouse or its wireless receiver.",
"Try a different USB port.",
"Replace the batteries if it is wireless.",
"Clean the optical sensor underneath the mouse.",
"Test the mouse on another computer to identify whether it is faulty."
]],

["Monitor Showing No Display", [
"Check that the monitor is switched on and its power cable is connected.",
"Check the HDMI, VGA or DisplayPort cable at both ends.",
"Select the correct input source using the monitor buttons.",
"Restart the computer and check the display connection.",
"Test with another cable or monitor if the problem continues."
]],

["Computer Overheating", [
"Shut down the computer and allow it to cool.",
"Keep the computer on a hard, flat surface with open air vents.",
"Clean external dust from the air vents carefully.",
"Check whether the cooling fans are operating normally.",
"If overheating continues, arrange professional cleaning and cooling-system inspection."
]],

["Hard Drive Not Detected", [
"Restart the computer and open BIOS or UEFI settings.",
"Check whether the storage drive appears in the detected devices list.",
"Shut down and unplug the computer before inspecting drive connections.",
"Ask a technician to inspect SATA and power connections if applicable.",
"If the drive makes clicking noises or contains important data, stop repeated attempts and seek data recovery help."
]],

["RAM Not Detected", [
"Check the installed memory capacity in BIOS or Windows.",
"Shut down and unplug the computer before inspecting memory modules.",
"Ask a technician to check whether RAM modules are seated correctly.",
"Test compatible memory modules individually if necessary.",
"Replace faulty or incompatible RAM after confirming the diagnosis."
]],

["USB Port Not Working", [
"Disconnect the USB device and reconnect it.",
"Try the device in another USB port.",
"Test the USB device on another computer.",
"Open Device Manager and check for USB controller errors.",
"Update USB drivers or arrange repair if the port is physically damaged."
]],

["Printer Not Printing", [
"Check that the printer is powered on and connected.",
"Make sure paper and ink or toner are available.",
"Check the USB or Wi-Fi connection.",
"Open printer settings and clear any stuck print jobs.",
"Update the printer driver and print a test page."
]],

["No Sound From Speakers", [
"Check the speaker power and volume level.",
"Make sure the audio cable is properly connected.",
"Select the correct output device in Windows Sound settings.",
"Test the speakers with another device.",
"Update the audio driver if the speakers still do not work."
]],

["Laptop Battery Not Charging", [
"Check the charger and wall socket.",
"Inspect the charging cable for visible damage.",
"Check whether the charging port is loose or damaged.",
"Review battery status using the manufacturer's diagnostic utility.",
"If the battery is swollen, stop using the laptop and seek professional service immediately."
]],

["Laptop Touchpad Not Working", [
"Check whether the touchpad was disabled using a keyboard shortcut.",
"Open Windows Settings and check touchpad settings.",
"Restart the laptop.",
"Update or reinstall the touchpad driver.",
"If the touchpad remains unresponsive, arrange hardware inspection."
]],

["Computer Randomly Restarting", [
"Check whether the computer is overheating.",
"Review recent hardware and software changes.",
"Check Windows error reports for restart information.",
"Inspect power connections and power supply condition.",
"Ask a technician to test faulty memory or other hardware."
]],

["Computer Making Unusual Noise", [
"Identify whether the sound comes from a fan, hard drive or another component.",
"Shut down the computer if grinding or clicking sounds occur.",
"Check for loose external objects or cables.",
"Arrange fan cleaning or replacement if a fan is noisy.",
"If a hard drive is clicking, stop using it and seek data recovery assistance."
]],

["Webcam Not Working", [
"Check that the webcam is connected properly.",
"Open Windows Privacy settings and allow camera access.",
"Check whether another application is using the camera.",
"Select the correct camera in your video application.",
"Update the camera driver and test again."
]],

["Microphone Not Working", [
"Check the microphone connection.",
"Make sure microphone mute is disabled.",
"Open Windows Sound settings and select the correct input device.",
"Allow microphone access in Privacy settings.",
"Test microphone input and update its driver if necessary."
]],

["Graphics Card Problem", [
"Check that the monitor cable is connected to the correct display output.",
"Restart the computer and check for display errors.",
"Update the graphics driver from the official manufacturer.",
"Check for overheating or unusual fan behavior.",
"Ask a technician to inspect GPU power connections and hardware condition."
]],

["Laptop Screen Flickering", [
"Restart the laptop and observe whether flickering continues.",
"Check the display refresh rate in Windows settings.",
"Update the graphics driver.",
"Connect an external monitor to help identify the display issue.",
"If the laptop screen or display cable is damaged, arrange professional repair."
]],

["Computer Freezing Frequently", [
"Wait briefly to see whether the computer recovers.",
"Check CPU, RAM and disk usage in Task Manager.",
"Close applications that are not required.",
"Check storage health and install available updates.",
"Test memory and other hardware if freezing continues."
]],

["Low Storage Space", [
"Open Windows Settings and select System > Storage.",
"Review temporary files before deleting them.",
"Uninstall applications that are no longer required.",
"Move personal files to a trusted backup drive.",
"Consider upgrading storage if capacity is insufficient."
]]

]
},

software: {
    title: "Software Troubleshooting",
    description: "20 common software problems with practical solutions.",
    icon: "fa-code",
    problems: [

["Application Not Opening", [
"Restart the computer.",
"Check whether the application is compatible with your Windows version.",
"Right-click the application and select Run as administrator if appropriate.",
"Check for application updates.",
"Repair or reinstall the application using its official installer."
]],

["Software Installation Failed", [
"Check available storage space.",
"Download the installer from the official website.",
"Check the software system requirements.",
"Run the installer with appropriate administrator permissions.",
"Read the installation error message and follow the recommended fix."
]],

["Application Keeps Crashing", [
"Restart the application.",
"Install the latest application updates.",
"Check whether your computer meets the software requirements.",
"Disable recently installed extensions or add-ons.",
"Reinstall the application if the crashes continue."
]],

["Computer Running Slowly", [
"Open Task Manager using Ctrl + Shift + Esc.",
"Identify programs consuming excessive CPU or memory.",
"Close applications that are not required.",
"Disable unnecessary startup applications.",
"Run a security scan and check available storage."
]],

["Virus or Malware Infection", [
"Do not open suspicious files or links.",
"Disconnect from the internet if an active infection is suspected.",
"Open Windows Security or another trusted antivirus.",
"Run a full system scan and follow the recommended removal steps.",
"Change important passwords from a separate trusted device if credentials may have been exposed."
]],

["Missing DLL Error", [
"Write down the exact DLL error message.",
"Restart the computer.",
"Repair or reinstall the affected application.",
"Install required components from official Microsoft sources.",
"Never download individual DLL files from unknown websites."
]],

["Software Not Responding", [
"Wait briefly to see whether the program recovers.",
"Open Task Manager using Ctrl + Shift + Esc.",
"Select the unresponsive application and use End Task if necessary.",
"Restart the application and check for updates.",
"Reinstall it if the issue happens repeatedly."
]],

["Application Update Failed", [
"Check your internet connection.",
"Ensure sufficient disk space is available.",
"Restart the application.",
"Check the official service status and update instructions.",
"Download updates only from the official application source."
]],

["Corrupted Software Files", [
"Restart the computer.",
"Check whether the application provides a repair option.",
"Back up important application data.",
"Repair the application through Windows settings if supported.",
"Uninstall and reinstall using the official installer."
]],

["Browser Keeps Crashing", [
"Restart the browser.",
"Update it to the latest version.",
"Disable recently added extensions.",
"Clear cached browsing data if appropriate.",
"Create a fresh browser profile if the issue continues."
]],

["File Cannot Be Opened", [
"Check whether the file exists in its original location.",
"Check the file extension.",
"Use an application that supports that file format.",
"Check whether the file is damaged or incomplete.",
"Restore another copy from backup if the file is corrupted."
]],

["Software License Error", [
"Check the software activation status.",
"Confirm that you are using the correct account.",
"Verify the license or subscription validity.",
"Check the computer date and time.",
"Contact the software provider for activation assistance."
]],

["Audio Software Problem", [
"Check the application's audio settings.",
"Select the correct input and output devices.",
"Check Windows volume and application permissions.",
"Restart the audio application.",
"Update the application and audio drivers."
]],

["Video Playback Error", [
"Check whether the video file is complete.",
"Try a trusted media player that supports the format.",
"Update the media player.",
"Check available system resources.",
"Install codecs only from trusted official sources if required."
]],

["Software Compatibility Issue", [
"Check the application's minimum system requirements.",
"Install the latest supported version.",
"Open Properties and check Compatibility settings.",
"Install required official runtime components.",
"Contact the software developer if compatibility remains an issue."
]],

["High CPU Usage", [
"Open Task Manager.",
"Sort running processes by CPU usage.",
"Identify the application using excessive resources.",
"Close unnecessary applications.",
"Scan for malware if unexpected CPU usage continues."
]],

["High Memory Usage", [
"Open Task Manager and select the Memory column.",
"Identify applications consuming excessive RAM.",
"Close unnecessary applications.",
"Update applications that have known memory issues.",
"Consider a RAM upgrade if normal workloads regularly exceed available memory."
]],

["Unwanted Pop-up Advertisements", [
"Close suspicious browser tabs without clicking advertisements.",
"Review installed browser extensions.",
"Remove unknown or unwanted extensions.",
"Check Windows installed applications for suspicious programs.",
"Run a trusted security scan."
]],

["Backup Software Failed", [
"Check whether the backup destination is connected.",
"Verify that sufficient storage space is available.",
"Check backup application permissions.",
"Review the backup error logs.",
"Run a small test backup and verify the restored files."
]],

["Application Cannot Connect Online", [
"Check whether the internet works in another application.",
"Restart the affected application.",
"Check the application's service status.",
"Review firewall permissions for the trusted application.",
"Contact the application provider if its service remains unavailable."
]]

]
},

network: {
    title: "Network Troubleshooting",
    description: "20 common network problems with practical solutions.",
    icon: "fa-wifi",
    problems: [

["No Internet Connection", [
"Check whether other devices can access the internet.",
"Check router and modem power indicators.",
"Restart the router and modem.",
"Reconnect your computer to the network.",
"Contact your internet service provider if the connection remains unavailable."
]],

["Slow Internet Speed", [
"Run an internet speed test using a trusted service.",
"Move closer to the Wi-Fi router.",
"Pause large downloads and streaming activities.",
"Restart the router.",
"Contact your provider if speeds remain below your subscribed plan."
]],

["Wi-Fi Not Connecting", [
"Make sure Wi-Fi is enabled.",
"Confirm that the correct network password is being used.",
"Forget the network and connect again.",
"Restart the wireless router.",
"Update the wireless adapter driver."
]],

["Network Cable Unplugged", [
"Check both ends of the Ethernet cable.",
"Reconnect the cable firmly.",
"Try a different router port.",
"Test another Ethernet cable.",
"Check the network adapter status in Windows."
]],

["IP Address Problem", [
"Open Windows Network settings.",
"Check whether the adapter is configured for automatic IP assignment.",
"Restart the router.",
"Run the Windows network troubleshooter.",
"Ask your network administrator before changing manual IP settings."
]],

["DNS Server Problem", [
"Check whether other websites are opening.",
"Restart your browser.",
"Restart your router.",
"Check DNS server settings with your network administrator.",
"Contact your internet provider if DNS resolution continues failing."
]],

["Limited Connectivity", [
"Restart the router and computer.",
"Forget the Wi-Fi network and reconnect.",
"Check the IP address configuration.",
"Run the Windows network troubleshooter.",
"Check router access restrictions or contact your network administrator."
]],

["Wi-Fi Keeps Disconnecting", [
"Check whether the router is restarting or losing power.",
"Move closer to the wireless router.",
"Check for interference from other electronic devices.",
"Update the wireless adapter driver.",
"Check router firmware and internet provider service status."
]],

["Router Not Working", [
"Check the router power adapter.",
"Inspect the power and internet indicator lights.",
"Restart the router.",
"Check the Ethernet cables and internet connection.",
"Contact the router manufacturer or internet provider if it remains faulty."
]],

["Cannot Access a Website", [
"Try opening another website.",
"Check whether the website is temporarily unavailable.",
"Restart your browser.",
"Clear the browser cache if necessary.",
"Check DNS and firewall settings."
]],

["Network Adapter Missing", [
"Open Device Manager.",
"Expand Network adapters.",
"Check whether the adapter is disabled or showing an error.",
"Install the correct driver from the computer manufacturer's website.",
"Get the network adapter checked if it is not detected."
]],

["Weak Wi-Fi Signal", [
"Move closer to the router.",
"Place the router in an open and central location.",
"Avoid physical obstructions.",
"Use the appropriate Wi-Fi frequency band.",
"Consider a compatible access point or mesh system for larger areas."
]],

["Ethernet Not Working", [
"Reconnect the Ethernet cable.",
"Check link lights on the computer and router.",
"Test a different cable and router port.",
"Check Ethernet adapter settings.",
"Update the network adapter driver."
]],

["High Network Latency", [
"Check network latency using a trusted diagnostic tool.",
"Pause large downloads and uploads.",
"Use Ethernet instead of Wi-Fi when possible.",
"Restart the router.",
"Contact your ISP if high latency continues."
]],

["Mobile Hotspot Not Connecting", [
"Make sure mobile hotspot is enabled.",
"Verify the hotspot password.",
"Check the maximum number of connected devices.",
"Turn Wi-Fi off and on again on the computer.",
"Restart both devices if the connection still fails."
]],

["Cannot Share Files Over Network", [
"Connect both computers to the same trusted network.",
"Enable Network Discovery where appropriate.",
"Review file and printer sharing settings.",
"Check folder sharing permissions.",
"Only share folders with trusted users and devices."
]],

["VPN Not Connecting", [
"Check your internet connection first.",
"Verify VPN account credentials.",
"Restart the VPN application.",
"Check the VPN provider's service status.",
"Contact your network administrator if access is restricted."
]],

["Network Printer Offline", [
"Check that the printer is powered on.",
"Verify the printer is connected to the correct network.",
"Check its IP address and network status.",
"Remove and add the printer again if necessary.",
"Update the printer driver."
]],

["Frequent Internet Disconnection", [
"Check router power and cable connections.",
"Observe whether all connected devices disconnect.",
"Check for router overheating.",
"Update router firmware using official instructions.",
"Report repeated disconnections to your internet provider."
]],

["Firewall Blocking Network Connection", [
"Check whether the application is trusted.",
"Review Windows Firewall allowed application settings.",
"Confirm the correct network profile is selected.",
"Allow only the required trusted application through the firewall.",
"Do not disable the firewall permanently."
]]

]
},

windows: {
    title: "Windows Troubleshooting",
    description: "20 common Windows problems with practical solutions.",
    icon: "fa-windows",
    problems: [

["Windows Update Failed", [
"Restart the computer.",
"Check the internet connection.",
"Make sure enough disk space is available.",
"Run Windows Update Troubleshooter if available.",
"Check the update error code using official Microsoft support."
]],

["Blue Screen Error", [
"Write down the displayed stop code.",
"Disconnect recently connected external devices.",
"Check for recently installed drivers or software.",
"Install available Windows and driver updates.",
"Run hardware diagnostics if the blue screen continues."
]],

["Windows Not Starting", [
"Disconnect unnecessary external devices.",
"Restart the computer.",
"Open Windows Recovery Environment if available.",
"Select Troubleshoot and then Startup Repair.",
"Back up important files before considering a Windows reset or reinstall."
]],

["Windows Running Slowly", [
"Open Task Manager.",
"Check CPU, memory and disk usage.",
"Close unnecessary applications.",
"Disable unwanted startup applications.",
"Check storage health and scan for malware."
]],

["Audio Not Working", [
"Check the speaker and headphone connections.",
"Make sure volume is not muted.",
"Select the correct output device in Sound settings.",
"Run the audio troubleshooter if available.",
"Update the audio driver."
]],

["Printer Not Connecting", [
"Make sure the printer is switched on.",
"Check its USB or Wi-Fi connection.",
"Open Windows Settings and select Printers & scanners.",
"Remove and add the printer again if necessary.",
"Install the correct printer driver."
]],

["Windows Search Not Working", [
"Restart the computer.",
"Check Windows Search settings.",
"Restart the Windows Search service if appropriate.",
"Use indexing troubleshooting options.",
"Install available Windows updates."
]],

["Taskbar Not Responding", [
"Press Ctrl + Shift + Esc to open Task Manager.",
"Find Windows Explorer in the Processes list.",
"Right-click Windows Explorer and select Restart.",
"Wait for the taskbar to reload.",
"Install available Windows updates if the issue continues."
]],

["Start Menu Not Opening", [
"Restart Windows Explorer through Task Manager.",
"Restart the computer.",
"Check for pending Windows updates.",
"Test whether another user account has the same problem.",
"Use official Windows repair options if the problem continues."
]],

["Screen Resolution Problem", [
"Right-click the desktop and open Display settings.",
"Select the recommended display resolution.",
"Check the display scaling settings.",
"Update the graphics driver.",
"Restart the computer if display changes do not apply correctly."
]],

["Bluetooth Not Working", [
"Make sure Bluetooth is enabled.",
"Check that Airplane mode is disabled.",
"Remove and pair the Bluetooth device again.",
"Run the Bluetooth troubleshooter if available.",
"Update the Bluetooth adapter driver."
]],

["Windows Activation Error", [
"Open Settings and select System > Activation.",
"Check the displayed activation error.",
"Confirm that the installed Windows edition matches the license.",
"Check internet connectivity and sign-in details.",
"Use the official Activation Troubleshooter or contact Microsoft support."
]],

["Disk Space Running Low", [
"Open Settings and select System > Storage.",
"Review temporary files carefully.",
"Uninstall applications that are no longer needed.",
"Move personal files to a secure backup location.",
"Upgrade storage if additional space is required."
]],

["System Restore Failed", [
"Check whether a valid restore point exists.",
"Make sure sufficient disk space is available.",
"Restart the computer.",
"Try the recovery process again using Windows recovery options.",
"Back up important data before major recovery operations."
]],

["Windows Security Warning", [
"Open Windows Security.",
"Review the exact warning and affected item.",
"Update security definitions.",
"Run a full antivirus scan.",
"Follow trusted Microsoft Security recommendations."
]],

["Login Password Problem", [
"Check keyboard layout and Caps Lock.",
"Verify that the correct user account is selected.",
"Check whether the computer is connected to the internet if using an online account.",
"Use official Microsoft account recovery options.",
"Contact your organization administrator for managed accounts."
]],

["File Explorer Crashing", [
"Restart Windows Explorer through Task Manager.",
"Restart the computer.",
"Install available Windows updates.",
"Check whether a recently installed extension is causing the issue.",
"Run system repair diagnostics if crashes continue."
]],

["Time and Date Incorrect", [
"Open Windows Settings.",
"Select Time & Language.",
"Enable automatic time settings.",
"Check the correct time zone.",
"Synchronize the system clock."
]],

["Windows Cannot Shut Down", [
"Save your work and close running applications.",
"Check whether Windows updates are pending.",
"Disconnect unnecessary external devices.",
"Restart and check whether the issue continues.",
"Review system error messages and seek technical assistance if required."
]],

["Windows Settings Not Opening", [
"Restart the computer.",
"Check whether Windows updates are pending.",
"Test the Settings application using another user account.",
"Use official Windows repair tools if appropriate.",
"Back up important files before attempting advanced recovery."
]]

]
}

};


/* ==========================================
   PAGE ELEMENTS
========================================== */

const guideList = document.getElementById("guideList");
const guideTitle = document.getElementById("guideTitle");
const guideDescription = document.getElementById("guideDescription");
const searchInput = document.getElementById("searchInput");
const resultsInfo = document.getElementById("resultsInfo");
const clearSearch = document.getElementById("clearSearch");

const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("category");

const category = guides[selectedCategory] ? selectedCategory : "hardware";


/* ==========================================
   DISPLAY PROBLEMS
========================================== */

function displayProblems(searchTerm = "") {

    const data = guides[category];

    const filteredProblems = data.problems
        .map((problem, index) => ({
            title: problem[0],
            steps: problem[1],
            number: index + 1
        }))
        .filter(problem => {
            const searchableText =
                problem.title + " " + problem.steps.join(" ");

            return searchableText.toLowerCase()
                .includes(searchTerm.toLowerCase());
        });

    guideList.innerHTML = "";

    resultsInfo.textContent =
        `Showing ${filteredProblems.length} of 20 problems`;

    if (filteredProblems.length === 0) {
        guideList.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No Problem Found</h3>
                <p>Try another search keyword.</p>
            </div>
        `;
        return;
    }

    filteredProblems.forEach(problem => {

        const details = document.createElement("details");
        details.className = "guide-card";

        const summary = document.createElement("summary");
        summary.className = "problem-heading";

        const number = document.createElement("span");
        number.className = "problem-number";
        number.textContent = String(problem.number).padStart(2, "0");

        const title = document.createElement("span");
        title.className = "problem-title";
        title.textContent = problem.title;

        const arrow = document.createElement("span");
        arrow.className = "arrow-icon";
        arrow.innerHTML = '<i class="fas fa-chevron-down"></i>';

        summary.append(number, title, arrow);

        const solution = document.createElement("div");
        solution.className = "solution-content";

        const heading = document.createElement("h4");
        heading.innerHTML =
            '<i class="fas fa-lightbulb"></i> Step-by-Step Solution';

        const list = document.createElement("ol");

        problem.steps.forEach(step => {
            const item = document.createElement("li");
            item.textContent = step;
            list.appendChild(item);
        });

        const tip = document.createElement("div");
        tip.className = "solution-tip";
        tip.innerHTML =
            '<i class="fas fa-info-circle"></i> ' +
            'Save important data before performing major troubleshooting operations.';

        solution.append(heading, list, tip);

        details.append(summary, solution);

        guideList.appendChild(details);

        // Keep only one solution open at a time
        details.addEventListener("toggle", () => {
            if (details.open) {
                guideList.querySelectorAll("details").forEach(other => {
                    if (other !== details) {
                        other.open = false;
                    }
                });
            }
        });

    });
}


/* ==========================================
   LOAD SELECTED CATEGORY
========================================== */

function loadCategory() {

    const data = guides[category];

    guideTitle.textContent = data.title + " Problems & Solutions";
    guideDescription.textContent = data.description;

    document.title = "TechFix - " + data.title;

    displayProblems();

    // Highlight selected navigation item
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");

        if (link.href.includes("category=" + category)) {
            link.classList.add("active");
        }
    });
}


/* ==========================================
   SEARCH
========================================== */

searchInput.addEventListener("input", () => {
    displayProblems(searchInput.value.trim());
});

clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    displayProblems();
    searchInput.focus();
});


/* ==========================================
   DARK MODE
========================================== */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("techfix-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem(
        "techfix-theme",
        isDark ? "dark" : "light"
    );

    themeToggle.innerHTML = isDark
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
});


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    menuBtn.innerHTML = navLinks.classList.contains("show")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});


/* ==========================================
   BACK TO TOP
========================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.style.display =
        window.scrollY > 350 ? "block" : "none";

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ==========================================
   FOOTER YEAR
========================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();



/* PAGE NAVIGATION: HOME, CATEGORIES, ABOUT, FAQ */

const pageParams = new URLSearchParams(window.location.search);
const selectedPage = pageParams.get("page");
const selectedCategoryName = pageParams.get("category");

const aboutPage = document.getElementById("aboutPage");
const faqPage = document.getElementById("faqPage");
const guideSection = document.getElementById("guideSection");
const heroSection = document.getElementById("hero");
const statsSection = document.querySelector(".stats-section");
const categoriesSection = document.getElementById("categories");

function showPage() {

    // Hide all special pages first
    aboutPage.classList.remove("active");
    faqPage.classList.remove("active");

    // Show normal website sections
    heroSection.style.display = "";
    statsSection.style.display = "";
    categoriesSection.style.display = "";

    guideSection.style.display = "none";

    if (selectedPage === "about") {

        aboutPage.classList.add("active");

        heroSection.style.display = "none";
        statsSection.style.display = "none";
        categoriesSection.style.display = "none";

        document.title = "About Us - TechFix";

    }

    else if (selectedPage === "faq") {

        faqPage.classList.add("active");

        heroSection.style.display = "none";
        statsSection.style.display = "none";
        categoriesSection.style.display = "none";

        document.title = "FAQ - TechFix";

    }

    else if (guides[selectedCategoryName]) {

        guideSection.style.display = "block";

        heroSection.style.display = "none";
        statsSection.style.display = "none";
        categoriesSection.style.display = "none";

        guideTitle.textContent =
            guides[selectedCategoryName].title + " Problems & Solutions";

        guideDescription.textContent =
            guides[selectedCategoryName].description;

        document.title =
            guides[selectedCategoryName].title + " - TechFix";

        displayProblems();

    }

    else {

        document.title = "TechFix - Computer Troubleshooting Guide";

    }

    // Highlight active navigation
    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.remove("active");

        const url = new URL(link.href, window.location.origin);

        if (
            url.searchParams.get("page") === selectedPage &&
            selectedPage
        ) {
            link.classList.add("active");
        }

        if (
            url.searchParams.get("category") === selectedCategoryName &&
            selectedCategoryName
        ) {
            link.classList.add("active");
        }

        if (
            !selectedPage &&
            !selectedCategoryName &&
            url.pathname.endsWith("index.html") &&
            !url.search
        ) {
            link.classList.add("active");
        }

    });

}

showPage();

const contactPage = document.getElementById("contactPage");

if (selectedPage === "contact") {

    aboutPage.classList.remove("active");
    faqPage.classList.remove("active");

    heroSection.style.display = "none";
    statsSection.style.display = "none";
    categoriesSection.style.display = "none";
    guideSection.style.display = "none";

    contactPage.classList.add("active");

    document.title = "Contact Us - TechFix";

} else {
    contactPage.classList.remove("active");
}

// Contact Form Functionality - Python Backend

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const inputs = contactForm.querySelectorAll("input");
        const name = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const subject = inputs[2].value.trim();
        const message = contactForm.querySelector("textarea").value.trim();

        try {
            const response = await fetch("https://Shafqat786.pythonanywhere.com/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    subject: subject,
                    message: message
                })
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message);
                contactForm.reset();
            } else {
                alert(result.message || "Something went wrong.");
            }

        } catch (error) {
            alert("Backend se connection nahi ho saka.");
            console.error("Error:", error);
        }
    });
}

