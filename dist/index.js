"use strict";
const getUserName = document.querySelector("#user");
const formSubmit = document.querySelector("#form");
const main_container = document.querySelector(".main_container");
// A reusable function
const myCustomFetcher = async (url, option) => {
    const response = await fetch(url, option);
    if (!response.ok) {
        throw new Error(`
               Network response was not ok - status : ${response.status}
            `);
    }
    const data = await response.json();
    console.log("Data", data);
    return data;
};
// Display the card UI
const showResultUI = (singleUser) => {
    const { avatar_url, url, location, login } = singleUser;
    main_container.insertAdjacentHTML("beforeend", `
          <div class="card">
            <img src=${avatar_url} alt=${login}/>
                <hr/>

                <div class="card-footer">
                    <img src="${avatar_url}" alt="${login}" />
                    <a href="${url}">GitHub</a>
                </div>
          </div>  
        `);
};
// Function call on load
const fetchUserData = (url) => {
    // another fun call 
    myCustomFetcher(url, {}).then((userInfo) => {
        for (const singleUser of userInfo) {
            showResultUI(singleUser);
            // console.log("Login" , singleUser);
        }
    });
};
fetchUserData("https://api.github.com/users");
// Search functionality
formSubmit?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const SearchTerm = getUserName.value.toLowerCase();
    try {
        const url = "https://api.github.com/users";
        const allusersInfo = await myCustomFetcher(url, {});
        console.log("allUSersInfo", allusersInfo);
        const matchingUsers = allusersInfo.filter((user) => {
            return user.login.toLowerCase().includes(SearchTerm);
        });
        // we need to clear the previous data
        main_container.innerHTML = "";
        if (matchingUsers.length === 0) {
            main_container?.insertAdjacentHTML("beforeend", `<p class="empty-msg">No Matching users Found</p>`);
        }
        else {
            for (const singleUser of matchingUsers) {
                showResultUI(singleUser);
            }
        }
        console.log("Searched Data -> ", SearchTerm);
    }
    catch (error) {
        console.log("Error While Searching");
    }
});
