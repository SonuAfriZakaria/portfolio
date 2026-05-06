const projectData = {
            1: {
                title: "Smart Library System",
                image: "public/Perpusmu.png",
                roles: [
                    "Developed the administrative Dashboard (both Frontend & Backend).",
                    "Designed the system's relational database architecture.",
                    "Implemented the RFID Card Authentication module for quick login."
                ],
                results: "Accelerated the book borrowing and returning process by 60% and eliminated unauthorized access using secure RFID validation. Provided librarians with a comprehensive, bug-free dashboard to track inventory seamlessly."
            },
            2: {
                title: "Boarding House Platform",
                image: "public/Rekost.png",
                roles: [
                    "Built the Master Data CRUD system for boarding house listings (Frontend & Backend).",
                    "Engineered the REST API architecture for mobile consumption.",
                    "Integrated Firebase Cloud Messaging for real-time Push Notifications."
                ],
                results: "Enabled landlords to efficiently manage multiple properties in one centralized dashboard. Significantly improved user engagement by delivering instant push notifications regarding booking statuses directly to the tenant's mobile app.",
                links: [
                    { label: "Web Repository", url: "https://github.com/newbieflank/web_rekost" },
                    { label: "Mobile Repository", url: "https://github.com/Ajhiezu/Re-Kos" }
                ]
            },
            3: {
                title: "Integrated Healthcare System",
                image: "public/Posyandu.png",
                roles: [
                    "Developed the Scheduling Dashboard for both Web and Mobile platforms.",
                    "Created the Pregnancy Weight Progression Chart module on the Mobile application.",
                    "Implemented Firebase for real-time Push Notifications.",
                    "Handled all API data exchanges between the Laravel Backend and Flutter Mobile App."
                ],
                results: "Successfully digitized maternal health records, entirely replacing manual logbooks. The mobile weight progression chart helped mothers visually track their health, leading to a 40% increase in routine check-up attendance.",
                links: [
                    { label: "Web Repository", url: "https://github.com/Mafirrr/Website_Posyandu" },
                    { label: "Mobile Repository", url: "https://github.com/Mafirrr/Mobile_Posyandu" }
                ]
            },
            4: {
                title: "Flood Early Warning System",
                image: "public/FloodSense.png",
                roles: [
                    "Spearheaded the Computer Vision / Object Detection algorithm to monitor water levels via camera.",
                    "Developed the Fuzzy Logic rules for accurate risk assessment.",
                    "Handled the IoT hardware integration to transmit real-time sensor and image data."
                ],
                results: "Created a highly reliable prototype for predicting flood risks in simulated environments. The system successfully triggered automated mobile alerts to communities minutes before critical water levels were reached."
            },
            5: {
                title: "ReKos V2 (Laravel Migration)",
                image: "public/laravelrekos.PNG",
                roles: [
                    "Migrating the legacy PHP Native web application to the modern Laravel framework.",
                    "Developing backend and frontend modules for the public Landing Page.",
                    "Building the Boarding House Owner Dashboard for centralized property management.",
                    "Implementing the Master Data CRUD for Kosts and Rooms, including complex photo upload handling."
                ],
                results: "Currently applying foundational DevOps principles to streamline deployment and server management. The migration significantly improves codebase maintainability, security, and scalability compared to the legacy system.",
                links: [
                    { label: "Laravel Repository", url: "https://github.com/newbieflank/ReKos_Laravel" }
                ]
            }
        };

        const modal = document.getElementById("project-modal");

        function openModal(projectId) {
            const data = projectData[projectId];
            
            // Set Title & Image
            document.getElementById("modal-title").innerText = data.title;
            document.getElementById("modal-image").src = data.image;
            
            // Set Roles
            const rolesList = document.getElementById("modal-roles");
            rolesList.innerHTML = "";
            data.roles.forEach(role => {
                const li = document.createElement("li");
                li.innerText = role;
                rolesList.appendChild(li);
            });

            // Set Results
            document.getElementById("modal-results").innerText = data.results;

            // Set Links
            const linksContainer = document.getElementById("modal-links");
            linksContainer.innerHTML = "";
            if (data.links && data.links.length > 0) {
                data.links.forEach(link => {
                    const a = document.createElement("a");
                    a.href = link.url;
                    a.target = "_blank";
                    a.className = "btn btn-outline";
                    a.style.padding = "0.5rem 1rem";
                    a.style.fontSize = "0.9rem";
                    a.style.display = "inline-flex";
                    a.style.alignItems = "center";
                    a.style.gap = "8px";
                    a.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg> ${link.label}`;
                    linksContainer.appendChild(a);
                });
            }
            
            // Show Modal
            modal.classList.add("show");
            document.body.style.overflow = "hidden"; // Prevent scrolling behind modal
        }

        function closeModal() {
            modal.classList.remove("show");
            document.body.style.overflow = "auto";
        }

        // Close modal when clicking outside the content box
        window.onclick = function(event) {
            if (event.target == modal) {
                closeModal();
            }
        }