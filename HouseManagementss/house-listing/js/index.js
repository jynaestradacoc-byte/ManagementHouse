// Resolves relative to wherever this project folder is served from,
// e.g. http://localhost/HouseManagement/index.html -> http://localhost/HouseManagement/api
const baseApiUrl = new URL("api", window.location.href).href.replace(/\/$/, "");

sessionStorage.setItem("baseAPIUrl", baseApiUrl);

let propertyTypes = [];


document.addEventListener("DOMContentLoaded", () => {

    displayPropertyTypes();

    displayProperties();

    document
        .getElementById("btn-submit")
        .addEventListener("click", () => {
            addProperty();
        });

});


// GET PROPERTY TYPES

const displayPropertyTypes = async () => {

    const select = document.getElementById("property-type");

    try {

        const response = await axios.get(
            `${baseApiUrl}/properties.php`,
            {
                params: {
                    operation: "getPropertyTypes"
                }
            }
        );

        if (response.status == 200 && Array.isArray(response.data)) {

            propertyTypes = response.data;

            let option = document.createElement("option");

            option.innerText = "Select Property Type";
            option.value = "";

            select.appendChild(option);


            propertyTypes.forEach((type) => {

                let option = document.createElement("option");

                option.innerText = type.type_name;

                option.value = type.type_id;

                select.appendChild(option);

            });

        } else {

            console.error("Unexpected response loading property types:", response.data);
            alert("Error loading property types. Check the console for details.");

        }

    } catch (error) {

        console.error("Failed to load property types:", error);
        alert("Could not reach the server to load property types. Is the API URL correct and is your local server running?");

    }

};


// GET ALL PROPERTIES

const displayProperties = async () => {

    try {

        const response = await axios.get(
            `${baseApiUrl}/properties.php`,
            {
                params: {
                    operation: "getAllProperties"
                }
            }
        );

        if (response.status == 200 && Array.isArray(response.data)) {

            displayPropertiesTable(response.data);

        } else {

            console.error("Unexpected response loading properties:", response.data);
            alert("Error loading properties. Check the console for details.");

        }

    } catch (error) {

        console.error("Failed to load properties:", error);
        alert("Could not reach the server to load properties. Is the API URL correct and is your local server running?");

    }

};


// DISPLAY TABLE

const displayPropertiesTable = (properties) => {

    const tableDiv = document.getElementById("table-div");

    tableDiv.innerHTML = "";


    const table = document.createElement("table");

    table.setAttribute("border", "1");


    const thead = document.createElement("thead");

    thead.innerHTML = `
        <tr>

            <th>Property Name</th>

            <th>Location</th>

            <th>Property Type</th>

            <th>Bedrooms</th>

            <th>Bathrooms</th>

            <th>Floor Area</th>

            <th>Lot Area</th>

            <th>Price</th>

            <th>Status</th>

        </tr>
    `;

    table.appendChild(thead);


    const tbody = document.createElement("tbody");


    properties.forEach((property) => {

        let row = document.createElement("tr");

        row.innerHTML = `

            <td>
                ${property.property_name}
            </td>

            <td>
                📍 ${property.property_location}
            </td>

            <td>
                ${property.type_name}
            </td>

            <td>
                ${property.bedrooms}
            </td>

            <td>
                ${property.bathrooms}
            </td>

            <td>
                ${property.floor_area} sqm
            </td>

            <td>
                ${property.lot_area} sqm
            </td>

            <td>
                ₱${Number(property.price).toLocaleString()}
            </td>

            <td>
                ${property.property_status}
            </td>

        `;

        tbody.appendChild(row);

    });


    table.appendChild(tbody);

    tableDiv.appendChild(table);

};



const addProperty = async () => {

    const propertyName =
        document.getElementById("property-name").value;

    const location =
        document.getElementById("location").value;

    const propertyTypeId =
        document.getElementById("property-type").value;

    const bedrooms =
        document.getElementById("bedrooms").value;

    const bathrooms =
        document.getElementById("bathrooms").value;

    const floorArea =
        document.getElementById("floor-area").value;

    const lotArea =
        document.getElementById("lot-area").value;

    const price =
        document.getElementById("price").value;

    const status =
        document.getElementById("status").value;


    // VALIDATION

    if (
        propertyName == "" ||
        location == "" ||
        propertyTypeId == "" ||
        bedrooms == "" ||
        bathrooms == "" ||
        floorArea == "" ||
        lotArea == "" ||
        price == "" ||
        status == ""
    ) {

        document.getElementById("message").innerHTML = `
            <p>
                Please complete all required fields.
            </p>
        `;

        return;

    }


    const jsonData = {

        propertyName: propertyName,

        location: location,

        propertyTypeId: propertyTypeId,

        bedrooms: bedrooms,

        bathrooms: bathrooms,

        floorArea: floorArea,

        lotArea: lotArea,

        price: price,

        status: status

    };


    const formData = new FormData();

    formData.append(
        "operation",
        "addProperty"
    );

    formData.append(
        "json",
        JSON.stringify(jsonData)
    );


    const response = await axios({

        url: `${baseApiUrl}/properties.php`,

        method: "POST",

        data: formData

    });


    if (response.data == 1) {

        document.getElementById("message").innerHTML = `
            <p>
                Property successfully added!
            </p>
        `;


        // GET UPDATED LIST

        displayProperties();


        // CLEAR FORM

        document.getElementById("property-name").value = "";

        document.getElementById("location").value = "";

        document.getElementById("property-type").value = "";

        document.getElementById("bedrooms").value = "";

        document.getElementById("bathrooms").value = "";

        document.getElementById("floor-area").value = "";

        document.getElementById("lot-area").value = "";

        document.getElementById("price").value = "";

        document.getElementById("status").value = "";


    } else {

        document.getElementById("message").innerHTML = `
            <p>
                Failed to add property.
            </p>
        `;

    }

};