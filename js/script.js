//fct signup


function signupClient() {
    //recup données
    var img = document.getElementById("img").value;
    var firstName = document.getElementById("fName").value;
    var lasttName = document.getElementById("lName").value;
    var email = document.getElementById("mail").value;
    var adress = document.getElementById("adress").value;
    var phoneNumber = document.getElementById("pNumber").value;
    var pwd = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPwd").value;

    //controle des donnéés saisis
    //nb caracters de firstname
    var isFirstNameValid = checkLength(firstName, 3);
    if (!isFirstNameValid) {
        document.getElementById("fnErreur").innerHTML = "please verify! First Name must have at least 3 caracters.";
        document.getElementById("fnErreur").style.color = "red";
    } else {
        document.getElementById("fnErreur").innerHTML = "";
    }
    //nb caracters de firstname
    var isLastNameValid = checkLength(lasttName, 4);
    if (!isLastNameValid) {
        document.getElementById("lnErreur").innerHTML = "please verify! Last Name must have at least 4 caracters.";
        document.getElementById("lnErreur").style.color = "red";
    } else {
        document.getElementById("lnErreur").innerHTML = "";
    }
    //format email
    var isEmailValid = emailIsValid(email);
    if (!isEmailValid) {
        document.getElementById("emailErr").innerHTML = "please verify! Format email not valid.";
        document.getElementById("emailErr").style.color = "red";
    } else {
        document.getElementById("emailErr").innerHTML = "";
    }
    //uniq email
    var usersTab = JSON.parse(localStorage.getItem("users") || "[]");
    var emailAlreadyExist = false;
    for (let i = 0; i < usersTab.length; i++) {
        if (email == usersTab[i].email) {
            emailAlreadyExist = true;
            break;
        }
    }
    if (emailAlreadyExist) {
        document.getElementById("emailuniq").innerHTML = "Try again ! Email already exist.";
        document.getElementById("emailuniq").style.color = "red";
    } else {
        document.getElementById("emailuniq").innerHTML = "";
    }
    //adress
    var isAdressValid = checkLength(adress, 5);
    if (!isAdressValid) {
        document.getElementById("adrErr").innerHTML = "please verify! Adress must have at least 5 caracters.";
        document.getElementById("adrErr").style.color = "red";
    } else {
        document.getElementById("adrErr").innerHTML = "";
    }
    //verif nb chiffre de phonenumber
    var isPhoneValid = checkPhone(phoneNumber);
    if (!isPhoneValid) {
        document.getElementById("phNum").innerHTML = "Phone  Number must be 8 numbers.";
        document.getElementById("phNum").style.color = "red";
    } else {
        document.getElementById("phNum").innerHTML = "";
    }
    //phone number must be a number
    var isFormatNumValid = checkNumber(phoneNumber);
    if (!isFormatNumValid) {
        document.getElementById("phErreur").innerHTML = "Please Enter Numbers Format !";
        document.getElementById("phErreur").style.color = "red";
    } else {
        document.getElementById("phErreur").innerHTML = "";
    }
    //verify password
    var isPwdLengthValid = checkLength(pwd, 6);
    if (!isPwdLengthValid) {
        document.getElementById("pwdErrLength").innerHTML = "Password must have at least 6 caracters !";
        document.getElementById("pwdErrLength").style.color = "red";
    } else {
        document.getElementById("pwdErrLength").innerHTML = "";
    }
    //password with at least one spetial char
    var isPwdSpChar = spetialChar(pwd);
    if (!isPwdSpChar) {
        document.getElementById("pwdErrSpChar").innerHTML = 'Password must have at least 1 Spetial caracter [!@#$%^&*(),.?":{}|<>]';
        document.getElementById("pwdErrSpChar").style.color = "red";
    } else {
        document.getElementById("pwdErrSpChar").innerHTML = "";
    }
    //confirm password
    var isConfirmPwd = ConfirmPwd(pwd, confirmPassword);
    if (!isConfirmPwd) {
        document.getElementById("confirmPwdErr").innerHTML = "Please Enter The Same Password !";
        document.getElementById("confirmPwdErr").style.color = "red";
    } else {
        document.getElementById("confirmPwdErr").innerHTML = "";

    }

    if (isFirstNameValid && isLastNameValid && isEmailValid && !emailAlreadyExist && isPhoneValid && isFormatNumValid && isPwdLengthValid && isPwdSpChar && isConfirmPwd && isAdressValid) {
        //object JSON

        var user = {
            id: generatedId(usersTab),
            role: "client",
            img: replaceCh(img),
            firstName: firstName,
            lasttName: lasttName,
            email: email,
            adress: adress,
            phoneNumber: phoneNumber,
            pwd: pwd,
            confirmPassword: confirmPassword,
        };
        //save in DB
        usersTab.push(user);
        localStorage.setItem("users", JSON.stringify(usersTab));
        //console.log("here user: ", user);
        location.replace("C:/Users/user/OneDrive/Bureau/project1/sona-master/login.html");
    }
}
function signupOwner() {
    //recup données
    var img = document.getElementById("img").value;
    var firstName = document.getElementById("fName").value;
    var lasttName = document.getElementById("lName").value;
    var email = document.getElementById("mail").value;
    var adress = document.getElementById("adress").value;
    var phoneNumber = document.getElementById("pNumber").value;
    var pwd = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPwd").value;

    //controle des donnéés saisis
    //nb caracters de firstname
    var isFirstNameValid = checkLength(firstName, 3);
    if (!isFirstNameValid) {
        document.getElementById("fnErreur").innerHTML = "please verify! First Name must have at least 3 caracters.";
        document.getElementById("fnErreur").style.color = "red";
    } else {
        document.getElementById("fnErreur").innerHTML = "";
    }
    //nb caracters de firstname
    var isLastNameValid = checkLength(lasttName, 4);
    if (!isLastNameValid) {
        document.getElementById("lnErreur").innerHTML = "please verify! Last Name must have at least 4 caracters.";
        document.getElementById("lnErreur").style.color = "red";
    } else {
        document.getElementById("lnErreur").innerHTML = "";
    }
    //format email
    var isEmailValid = emailIsValid(email);
    if (!isEmailValid) {
        document.getElementById("emailErr").innerHTML = "please verify! Format email not valid.";
        document.getElementById("emailErr").style.color = "red";
    } else {
        document.getElementById("emailErr").innerHTML = "";
    }
    //uniq email
    var usersTab = JSON.parse(localStorage.getItem("users") || "[]");
    var emailAlreadyExist = false;
    for (let i = 0; i < usersTab.length; i++) {
        if (email == usersTab[i].email) {
            emailAlreadyExist = true;
            break;
        }
    }
    if (emailAlreadyExist) {
        document.getElementById("emailuniq").innerHTML = "Try again ! Email already exist.";
        document.getElementById("emailuniq").style.color = "red";
    } else {
        document.getElementById("emailuniq").innerHTML = "";
    }
    //adress
    var isAdressValid = checkLength(adress, 5);
    if (!isAdressValid) {
        document.getElementById("adrErr").innerHTML = "please verify! Adress must have at least 5 caracters.";
        document.getElementById("adrErr").style.color = "red";
    } else {
        document.getElementById("adrErr").innerHTML = "";
    }
    //verif nb chiffre de phonenumber
    var isPhoneValid = checkPhone(phoneNumber);
    if (!isPhoneValid) {
        document.getElementById("phNum").innerHTML = "Phone  Number must be 8 numbers.";
        document.getElementById("phNum").style.color = "red";
    } else {
        document.getElementById("phNum").innerHTML = "";
    }
    //phone number must be a number
    var isFormatNumValid = checkNumber(phoneNumber);
    if (!isFormatNumValid) {
        document.getElementById("phErreur").innerHTML = "Please Enter Numbers Format !";
        document.getElementById("phErreur").style.color = "red";
    } else {
        document.getElementById("phErreur").innerHTML = "";
    }
    //verify password
    var isPwdLengthValid = checkLength(pwd, 6);
    if (!isPwdLengthValid) {
        document.getElementById("pwdErrLength").innerHTML = "Password must have at least 6 caracters !";
        document.getElementById("pwdErrLength").style.color = "red";
    } else {
        document.getElementById("pwdErrLength").innerHTML = "";
    }
    //password with at least one spetial char
    var isPwdSpChar = spetialChar(pwd);
    if (!isPwdSpChar) {
        document.getElementById("pwdErrSpChar").innerHTML = 'Password must have at least 1 Spetial caracter [!@#$%^&*(),.?":{}|<>]';
        document.getElementById("pwdErrSpChar").style.color = "red";
    } else {
        document.getElementById("pwdErrSpChar").innerHTML = "";
    }
    //confirm password
    var isConfirmPwd = ConfirmPwd(pwd, confirmPassword);
    if (!isConfirmPwd) {
        document.getElementById("confirmPwdErr").innerHTML = "Please Enter The Same Password !";
        document.getElementById("confirmPwdErr").style.color = "red";
    } else {
        document.getElementById("confirmPwdErr").innerHTML = "";

    }

    if (isFirstNameValid && isLastNameValid && isEmailValid && !emailAlreadyExist && isPhoneValid && isFormatNumValid && isPwdLengthValid && isPwdSpChar && isConfirmPwd && isAdressValid) {
        //object JSON

        var user = {
            id: generatedId(usersTab),
            img: replaceCh(img),
            role: "owner",
            status: "not validated",
            firstName: firstName,
            lasttName: lasttName,
            email: email,
            adress: adress,
            phoneNumber: phoneNumber,
            pwd: pwd,
            confirmPassword: confirmPassword,
        }
        //save in DB
        usersTab.push(user);
        localStorage.setItem("users", JSON.stringify(usersTab));
        //console.log("here user: ", user);
        location.replace("C:/Users/user/OneDrive/Bureau/project1/sona-master/login.html");

    }


}
function signupAdmin() {
    //recup données
    var firstName = document.getElementById("fName").value;
    var lasttName = document.getElementById("lName").value;
    var email = document.getElementById("mail").value;
    var pwd = document.getElementById("password").value;
    //var confirmPassword = document.getElementById("confirmPwd").value;

    //controle des donnéés saisis
    //nb caracters de firstname
    var isFirstNameValid = checkLength(firstName, 3);
    if (!isFirstNameValid) {
        document.getElementById("fnErreur").innerHTML = "please verify! First Name must have at least 3 caracters.";
        document.getElementById("fnErreur").style.color = "red";
    } else {
        document.getElementById("fnErreur").innerHTML = "";
    }
    //nb caracters de firstname
    var isLastNameValid = checkLength(lasttName, 4);
    if (!isLastNameValid) {
        document.getElementById("lnErreur").innerHTML = "please verify! Last Name must have at least 4 caracters.";
        document.getElementById("lnErreur").style.color = "red";
    } else {
        document.getElementById("lnErreur").innerHTML = "";
    }
    //format email
    var isEmailValid = emailIsValid(email);
    if (!isEmailValid) {
        document.getElementById("emailErr").innerHTML = "please verify! Format email not valid.";
        document.getElementById("emailErr").style.color = "red";
    } else {
        document.getElementById("emailErr").innerHTML = "";
    }
    //uniq email
    var usersTab = JSON.parse(localStorage.getItem("users") || "[]");
    var emailAlreadyExist = false;
    for (let i = 0; i < usersTab.length; i++) {
        if (email == usersTab[i].email) {
            emailAlreadyExist = true;
            break;
        }
    }
    if (emailAlreadyExist) {
        document.getElementById("emailuniq").innerHTML = "Try again ! Email already exist.";
        document.getElementById("emailuniq").style.color = "red";
    } else {
        document.getElementById("emailuniq").innerHTML = "";
    }

    //verify password legth
    var isPwdLengthValid = checkLength(pwd, 6);
    if (!isPwdLengthValid) {
        document.getElementById("pwdErrLength").innerHTML = "Password must have at least 6 caracters !";
        document.getElementById("pwdErrLength").style.color = "red";
    } else {
        document.getElementById("pwdErrLength").innerHTML = "";
    }
    //password with at least one spetial char
    var isPwdSpChar = spetialChar(pwd);
    if (!isPwdSpChar) {
        document.getElementById("pwdErrSpChar").innerHTML = 'Password must have at least 1 Spetial caracter [!@#$%^&*(),.?":{}|<>]';
        document.getElementById("pwdErrSpChar").style.color = "red";
    } else {
        document.getElementById("pwdErrSpChar").innerHTML = "";
    }


    if (isFirstNameValid && isLastNameValid && isEmailValid && !emailAlreadyExist && isPwdLengthValid && isPwdSpChar) {
        //object JSON

        var user = {
            id: generatedId(usersTab),
            role: "admin",
            firstName: firstName,
            lasttName: lasttName,
            email: email,
            pwd: pwd,
        }
        //save in DB
        usersTab.push(user);
        localStorage.setItem("users", JSON.stringify(usersTab));
        //console.log("here user: ", user);
    }

}
//fct pour controler la longueur du firstname
function checkLength(ch, x) {
    return (ch.length >= x);
}
// fonction utilise une expression régulière pour vérifier si un e-mail est au format valide.
function emailIsValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
//fct pour verifier le nbre de chiffre de telephone
function checkPhone(number) {
    return (number.length === 8);
}
//fct qui accepte que des numbers pour phone
function checkNumber(number) {
    return (!isNaN(number));
}

//password must have at least special caracters
function spetialChar(password) {
    var spetialCaracters = /[!@#$%^&*(),.?":{}|<>]/;
    return (spetialCaracters.test(password));
}
//confirm password
function ConfirmPwd(password, confirmPassword) {
    return (password === confirmPassword);
}

//fct pour generer un id 
function generatedId(T) {
    var max;
    if (T.length == 0) {
        max = 0;
    } else {
        max = T[0].id;
        for (let i = 0; i < T.length; i++) {
            if (T[i].id > max) {
                max = T[i].id;
            }
        }
    }
    return max + 1;
}

//fct login client
function login() {

    var email = document.getElementById("email").value;
    var pwd = document.getElementById("pwd").value;

    var usersTab = JSON.parse(localStorage.getItem("users") || "[]");
    var foundedUser;
    for (let i = 0; i < usersTab.length; i++) {
        if (email === usersTab[i].email && pwd === usersTab[i].pwd) {
            foundedUser = usersTab[i];
            break;
        }
    }
    //console.log("foundedUser: ", foundedUser);

    if (foundedUser) {

        if (foundedUser.role == "client") {
            localStorage.setItem("connectedUserId", foundedUser.id);
            location.replace("houses.html");
        } else if (foundedUser.role == "owner") {

            if (foundedUser.status == "not validated") {
                document.getElementById("loginErr").innerHTML = "Your account is not approuved yet by the admin !";
                document.getElementById("loginErr").style.color = "red";

            } else {
                localStorage.setItem("connectedUserId", foundedUser.id);
                location.replace("dashboard-owner.html");
            }
        } else {
            localStorage.setItem("connectedUserId", foundedUser.id);
            location.replace("dashboard-admin.html");
        }

    } else {
        document.getElementById("loginErr").innerHTML = "Please Verify your Email Or/And Password !";
        document.getElementById("loginErr").style.color = "red";
    }

}
//fct pour ajouter maison d'hote
function addHouse() {

    //recup données
    var imgHouse = document.getElementById("imgHouse").value;
    var houseName = document.getElementById("name").value;
    var houseCity = document.getElementById("city").value;
    document.getElementById("result").textContent = houseCity;
    var houseAddress = document.getElementById("adress").value;
    var nbRooms = document.getElementById("nbRooms").value;
    var houseDescript = document.getElementById("descript").value;
    var connectedUserId = localStorage.getItem("connectedUserId");

    //length name
    var isHouseNameValid = checkLength(houseName, 4);
    if (!isHouseNameValid) {
        document.getElementById("nErreur").innerHTML = "Name must have at least 4 caracters !";
        document.getElementById("nErreur").style.color = "red";
    } else {
        document.getElementById("nErreur").innerHTML = "";
    }

    //nb rooms
    var isnbRoomsValid = nbRoomsInHouse(nbRooms);
    if (!isnbRoomsValid) {
        document.getElementById("nbErreur").innerHTML = "Every House must have at least 2 Rooms And Maximum 5 !";
        document.getElementById("nbErreur").style.color = "red";
    } else {
        document.getElementById("nbErreur").innerHTML = "";
    }

    if (isHouseNameValid && isnbRoomsValid) {

        var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");

        //json object
        var house = {
            id: generatedId(housesTab),
            imgHouse: replaceCh(imgHouse),
            idOwner: connectedUserId,
            houseName: houseName,
            houseCity: houseCity,
            houseAddress: houseAddress,
            nbRooms: nbRooms,
            houseDescript: houseDescript,
        };
        housesTab.push(house);
        localStorage.setItem("houses", JSON.stringify(housesTab));
        window.open("C:/Users/user/OneDrive/Bureau/project1/sona-master/dashboard-owner.html", "_self");
        // location.reload();

    }
}

//fct pour compter nb rooms
function nbRoomsInHouse(nb) {
    return (nb >= 2 && nb <= 5);
}

//fct display all houses
function displayHouses() {
    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");
    var content = "";

    for (let i = 0; i < housesTab.length; i++) {
        content = content + `
                       <div class="col-lg-3 col-md-6 mb-2 ">
                         <img src="${housesTab[i].imgHouse}" alt="house photo" class="shadow-lg mb-2" width="350px" height="350px" style=" border-radius: 10px;">
                         <div>
                            <h4>${housesTab[i].houseName}</h4>
                            <table>
                                <tbody>
                                    <tr>
                                        <td >Rooms Number: ${housesTab[i].nbRooms}</td>
                                    </tr>
                                    <tr>
                                        <td >City: ${housesTab[i].houseCity}</td>
                                    </tr>
                                    <tr>
                                        <td >Address: ${housesTab[i].houseAddress}</td>
                                    </tr>
                                    <tr>
                                        <td>${housesTab[i].houseDescript}</td>
                                    </tr>
                                </tbody>
                            </table>
                            <button class="btn btn-dark mb-2" target="_self" onclick="goToDisplay(${housesTab[i].id})">More Details</button>
                            </div>
                        </div>`;

    }
    document.getElementById("displayHouses").innerHTML = content;

}
//fct pour enregistrer l'id du house/room afficher et redirect vers cet produit
function goToDisplay(id) {
    localStorage.setItem("displayedHouseId", id);
    window.open("C:/Users/user/OneDrive/Bureau/project1/sona-master/house-details-rooms.html", "_self");
}
function goToDisplayRoom(id) {
    localStorage.setItem("displayedRoomId", id);
    window.open("C:/Users/user/OneDrive/Bureau/project1/sona-master/room-details.html", "_self");
}
//fct pour afficher les rooms de chaque house
function displayEveryHouseRooms() {
    const displayedHouseId = localStorage.getItem("displayedHouseId");
    const roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

    const dateIn = localStorage.getItem("selectedDateIn");
    const dateOut = localStorage.getItem("selectedDateOut");

    const house = findObjByKeyAndId(displayedHouseId, "houses");

    let content = `
        <h4 class="text-center mb-5">Welcome to <span class="text-primary fst-italic">"${house.houseName}"</span> Guest House</h4>
        <div class="row">
    `;

    for (let i = 0; i < roomsTab.length; i++) {
        const room = roomsTab[i];

        if (room.idHouse == displayedHouseId) {
            const disponible = isRoomAvailable(room.id, dateIn, dateOut, bookings);

            content += `
                <div class="col-lg-3 col-md-6 mb-2">
                    <div class="hp-room-item set-bg shadow-lg ${disponible ? '' : 'grisee'}" data-setbg="${room.roomImg}" style="border-radius: 10px;">
                        <div class="hr-text">
                            <h3>${room.roomName}</h3>
                            <h2>${room.price}dt <span>/Pernight</span></h2>
                            <table>
                                <tbody>
                                    <tr>
                                        <td class="r-o">Capacité:</td>
                                        <td>${room.capacite}</td>
                                    </tr>
                                    <tr>
                                        <td class="r-o">Services:</td>
                                        <td>Wifi, Television, Bathroom,...</td>
                                    </tr>
                                    <tr>
                                        <td class="r-o">Options:</td>
                                        <td>pet care, Baby-sitting, Bowl or basket provided..</td>
                                    </tr>
                                </tbody>
                            </table>
                            ${
                                disponible
                                    ? `<button class="btn btn-dark" onclick="goToDisplayRoom(${room.id})">More Details</button>`
                                    : `<span class="text-muted">Indisponible à ces dates</span>`
                            }
                        </div>
                    </div>
                </div>
            `;
        }
    }

    content += `</div>`; // Fin de row
    document.getElementById("houseDetails").innerHTML = content;
}

//fct pour ajouter une chambre
function addRoom() {

    //recup données
    var roomImg = document.getElementById("imgRoom").value;
    var roomName = document.getElementById("nameRoom").value;
    var capacite = document.getElementById("capacityRoom").value;
    var price = document.getElementById("priceRoom").value;
    var descriptRoom = document.getElementById("descriptRoom").value;
    var displayedHouseId = localStorage.getItem("displayedHouseId");

    //nb rooms pour chaque maison doit <= 5
    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");


    var isValidNbAdded = nbRoomsAddedToHouse(displayedHouseId);
    if (!isValidNbAdded) {
        document.getElementById("saveRoom").innerHTML = "Every house must have maximum 5 rooms !";
        document.getElementById("saveRoom").style.color = "red";
    } else {
        document.getElementById("saveRoom").innerHTML = "";
    }

    //length name
    var isRoomNameValid = checkLength(roomName, 4);
    if (!isRoomNameValid) {
        document.getElementById("nmErreur").innerHTML = "Name must have at least 4 caracters !";
        document.getElementById("nmErreur").style.color = "red";
    } else {
        document.getElementById("nmErreur").innerHTML = "";
    }
    //capacity et price doit etre nb >0

    if (isRoomNameValid && capacite > 0 && price > 0 && isValidNbAdded) {

        //var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");

        //json object
        var room = {
            id: generatedId(roomsTab),
            roomImg: replaceCh(roomImg),
            idHouse: displayedHouseId,
            roomName: roomName,
            capacite: capacite,
            price: price,
            descriptRoom: descriptRoom,
        };
        roomsTab.push(room);
        localStorage.setItem("rooms", JSON.stringify(roomsTab));

        location.reload();
    }
}

//fct pour ajouter maximum 5 chambres dans une maison
function nbRoomsAddedToHouse(houseId) {
    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");
    var count = 0;
    for (var i = 0; i < roomsTab.length; i++) {
        if (roomsTab[i].idHouse == houseId) {
            count++;
        }
    }

    if (count < 5) {
        return true;
    } else {
        return false;
    }
}

//fct affichage room
function displayRoom() {
    var displayedRoomId = localStorage.getItem("displayedRoomId");
    var connectedUserId = localStorage.getItem("connectedUserId");
    // var usersTab = JSON.parse(localStorage.getItem("users") || "[]");
    var user = findObjByKeyAndId(connectedUserId, "users");
    var foundedRoom;
    var content = "";
    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");
    for (let i = 0; i < roomsTab.length; i++) {
        if (displayedRoomId == roomsTab[i].id) {
            foundedRoom = roomsTab[i];
            break;
        }
    }
    if (foundedRoom && user.role == "owner" || user.role == "admin") {
        content = content + ` 
                   <div class="row">
                    <div class="room-details-item col-lg-6">
                        <img src="${foundedRoom.roomImg}" alt="room image" width="100%" style="border-radius: 10px;" class="shadow-lg">
                        
                        </div>
                    <div class="room-details-item col-lg-6">
                        <div class="rd-text">
                            <div class="rd-title">
                                <h3>${foundedRoom.roomName}</h3>
                               
                            </div>
                            <h2>${foundedRoom.price}dt<span>/Pernight</span></h2>
                            <table>
                                <tbody>
                                    <tr>
                                        <td class="r-o">Capacity:</td>
                                        <td>${foundedRoom.capacite} Person(s)</td>
                                    </tr>
                                  
                                    <tr>
                                        <td class="r-o">Services:</td>
                                        <td>Wifi, Television, Bathroom,...</td>
                                    </tr>
                                      
                                    <tr>
                                        <td class="r-o">Options:</td>
                                        <td>Pet care, Baby-sitting, Bowl or basket provided..</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p class="f-para">${foundedRoom.descriptRoom}</p>
                           
                        </div>
                    </div>
                   
                </div>`;
    } else {
        content = content + ` 
        <div class="row">
        <div class="room-details-item col-lg-6">
                        <img src="${foundedRoom.roomImg}" alt="room image" width="100%" style="border-radius: 10px;" class="shadow-lg">
                        <div class="rd-text">
                            <div class="rd-title">
                                <h3>${foundedRoom.roomName}</h3>
                                <div class="rdt-right">
                                    <div class="rating">
                                        <i class="icon_star"></i>
                                        <i class="icon_star"></i>
                                        <i class="icon_star"></i>
                                        <i class="icon_star"></i>
                                        <i class="icon_star-half_alt"></i>
                                    </div>
                                </div>
                            </div>
                            <h2>${foundedRoom.price}dt<span>/Pernight</span></h2>
                            <table>
                                <tbody>
                                    <tr>
                                        <td class="r-o">Capacity:</td>
                                        <td>${foundedRoom.capacite} Person(s)</td>
                                    </tr>
                                  
                                    <tr>
                                        <td class="r-o">Services:</td>
                                        <td>Wifi, Television, Bathroom,...</td>
                                    </tr>
                                      
                                    <tr>
                                        <td class="r-o">Options:</td>
                                        <td>Pet care, Baby-sitting, Bowl or basket provided..</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p class="f-para">${foundedRoom.descriptRoom}</p>
                           
                        </div>
                    </div>
                     <div class="col-lg-4">
                    <div class="room-booking">
                        <h3>Your Reservation</h3>
                        <form>
                            <div class="check-date">
                                <label for="date-in">Check In:</label>
                                <input type="date" id="date-in" min="">
                                <span id="dateInErr"></span>
                                <span id="dateToday"></span>
                                <!-- <i class="icon_calendar"></i> -->
                            </div>
                            <div class="check-date">
                                <label for="date-out">Check Out:</label>
                                <input type="date" id="date-out">
                                <span id="dateErr"></span>
                                <span id="dateOutErr"></span>

                                <!-- <i class="icon_calendar"></i> -->
                            </div>
                            <div class="select-option">
                                <label for="guest">Number Of Persons:</label>
                                <input type="number" class="form-control" id="nbPerson">
                                <span id="nbErreur"></span>
                            </div>

                            <!-- <button type="submit">Check Availability</button> -->
                            <button type="button" onclick="addBooking()">Booking Now</button>
                            <span id="addBooking"></span>
                        </form>
                    </div>
                    </div>
                </div>`;
    }
    document.getElementById("roomDetails").innerHTML = content;
}

//fct pour trouver l'object json avec un id et key pour acceder à ces attributs
function findObjByKeyAndId(id, key) {
    var Tab = JSON.parse(localStorage.getItem(key) || "[]");
    var foundedObj = {};
    for (let i = 0; i < Tab.length; i++) {
        if (id == Tab[i].id) {
            foundedObj = Tab[i];
            break;
        }
    }
    return (foundedObj);
}
//fct pour reserver 
function addBooking() {

    var displayedRoomId = localStorage.getItem("displayedRoomId");
    var bookingsTab = JSON.parse(localStorage.getItem("bookings") || "[]");
    var foundedRoom = findObjByKeyAndId(displayedRoomId, "rooms");
    var connectedUserId = localStorage.getItem("connectedUserId");
    var dateIn = document.getElementById("date-in").value;
    var dateOut = document.getElementById("date-out").value;
    var nbPerson = document.getElementById("nbPerson").value;

    // la date d'aujourd'hui au format YYYY-MM-DD
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, '0');//padStart convertit 5 a 05
    var day = String(now.getDate()).padStart(2, '0');
    var today = `${year}-${month}-${day}`;

    //si aucun client connecté
    if (connectedUserId == null) {
        alert("You must login ! Please click 'OK' to complete..");
        location.replace("C:/Users/user/OneDrive/Bureau/project1/sona-master/login.html")
    }

    //verif nb personne
    var isNbPersonValid;
    if (nbPerson > foundedRoom.capacite || nbPerson < 1) {
        document.getElementById("nbErreur").innerHTML = "Please verify the number of people in a room !";
        document.getElementById("nbErreur").style.color = "red";
        isNbPersonValid = false;
    } else {

        document.getElementById("nbErreur").innerHTML = "";
        isNbPersonValid = true;
    }

    // verif que date non vide
    // Vérification que la date est à partir d'aujourd'hui

    var isDateTrue = true;
    var isDateValid = true;

    document.getElementById("dateInErr").innerHTML = "";
    document.getElementById("dateOutErr").innerHTML = "";
    document.getElementById("dateToday").innerHTML = "";

    if (!dateIn) {
        document.getElementById("dateInErr").innerHTML = "Date In is empty !";
        document.getElementById("dateInErr").style.color = "red";
        isDateTrue = false;

    } else if (dateIn && dateIn < today) {
        document.getElementById("dateToday").innerHTML = "date must be from today !";
        document.getElementById("dateToday").style.color = "red";
        isDateValid = false;
    }
    // verif que dateout doit etre > dateIn
    var isDateOut = true;
    document.getElementById("dateErr").innerHTML = "";

    if (!dateOut) {
        document.getElementById("dateOutErr").innerHTML = "Date Out is empty !";
        document.getElementById("dateOutErr").style.color = "red";
        isDateTrue = false;

    } else if (dateOut && (dateOut < dateIn)) {
        document.getElementById("dateErr").innerHTML = "date Out must be greater than Date In !";
        document.getElementById("dateErr").style.color = "red";
        isDateOut = false;
    }

    // verif si date libre
    if (isDateTrue && isDateValid && isDateOut) {
        for (let i = 0; i < bookingsTab.length; i++) {
            if (displayedRoomId == bookingsTab[i].idRoom) {
                var existingIn = stripTime(bookingsTab[i].dateIn);
                var existingOut = stripTime(bookingsTab[i].dateOut);
                var newIn = stripTime(dateIn);
                var newOut = stripTime(dateOut);

                if (!(newIn.getTime() >= existingOut.getTime() || newOut.getTime() <= existingIn.getTime())) {

                    document.getElementById("dateInErr").innerHTML = "Date already checked !";
                    document.getElementById("dateInErr").style.color = "red";
                    isDateTrue = false;
                    break;
                }

            }
        }

        if (isNbPersonValid && isDateTrue && isDateValid) {
            //json obj
            var order = {
                id: generatedId(bookingsTab),
                idClient: connectedUserId,
                idRoom: displayedRoomId,
                dateIn: dateIn,
                dateOut: dateOut,
                status: "not validated",
                statusClient: "pending",
            }

            bookingsTab.push(order);
            localStorage.setItem(("bookings"), JSON.stringify(bookingsTab));
            window.open("C:/Users/user/OneDrive/Bureau/project1/sona-master/client-cart.html", "_self");
            location.reload();
        }
    }
}
// fct pour la reservation ne pas inclut heure a minuit 00-00-00 pour comparer uniquement la date (jour/mois/année)
// c a d enlève l’heure de la date
function stripTime(date) {
    let [y, m, d] = date.split("-");// Séparer la chaîne de caractères (date) en 3 parties
    return new Date(Number(y), Number(m) - 1, Number(d)); // Créer une nouvelle date sans l'heure (00:00:00)
}


//total nights reservé
function totalNights(dateIn, dateOut) {
    return ((new Date(dateOut) - new Date(dateIn)) / (1000 * 60 * 60 * 24));

}


//fct pour afficher tous les reservations pour l'admin
function displayAllBookings() {
    var bookingsTab = JSON.parse(localStorage.getItem("bookings") || "[]");
    var content = "";
    var s = 0;

    for (let i = 0; i < bookingsTab.length; i++) {


        s = s + Number(findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price * totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut));

        content = content + ` <tr>
                                <td>
                                    ${bookingsTab[i].id}
                                </td>
                                <td>
                                ${findObjByKeyAndId(bookingsTab[i].idClient, "users").firstName} ${findObjByKeyAndId(bookingsTab[i].idClient, "users").lasttName}                         
                                </td>
                              
                                <td>
                                    <h5>${findObjByKeyAndId((findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").idHouse), "houses").houseName}</h5>
                                </td>
                                <td>
                                    <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").roomName}</h5>
                                </td>
                                <td>
                                    <h5>${bookingsTab[i].dateIn}</h5>
                                </td>
                                <td>
                                    <h5>${bookingsTab[i].dateOut}</h5>
                                </td>
                            
                                <td>
                                    <h5 class="text-center">${totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut)}</h5>
                                </td>
                                <td>
                                    <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price}</h5>
                                </td>
                                <td>
                                    <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price * totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut)}</h5>
                                </td>
                                <td>
                                <button class="btn btn-danger" onclick="deleteBookingOrRoomOrUser(${bookingsTab[i].id}, 'bookings')">Delete</button>                               
                                </td>
                                
                            
                            </tr>
                           `;
    }

    document.getElementById("bookingTr").innerHTML = content + `Total Sum : ${s}`;
}
//afficher tous les utulisateurs 
function displayAllUsers() {
    var usersTab = JSON.parse(localStorage.getItem("users") || "[]");
    var content = "";

    for (let i = 0; i < usersTab.length; i++) {

        let btnId = `ownerValidated${usersTab[i].id}`;//var dynamique puisque chaque user a un id de button ownerValidated1/ownerValidated6: si tous 
        // les boutons ont id="ownerValidated", tu ne pourras modifier qu’un seul bouton (le premier trouvé), pas les autres. et aussi dans une boucle
        let isValidated = usersTab[i].status === "validated";
        let btnText = isValidated ? "Validated" : "Validate";
        let btnStyle = isValidated
            ? "style='background-color: green; color: white; border: none'"
            : "class='btn btn-warning'";
        let btnDisabled = isValidated ? "disabled" : "";
        let btnClick = isValidated ? "" : `onclick="validateOwner(${usersTab[i].id})"`;

        if (usersTab[i].role != "admin") {
            if (usersTab[i].role == "owner") {

                content = content + ` <tr>
                    <td>
                        ${usersTab[i].id}
                    </td>
                    <td>
                    ${usersTab[i].firstName} ${usersTab[i].lasttName}                         
                    </td>
                    <td>
                        <h5>${usersTab[i].phoneNumber}</h5>
                    </td>
                    <td>
                        <h5>${usersTab[i].email}</h5>
                    </td>
                    <td>
                        <h5>${usersTab[i].role}</h5>
                    </td>
                
                   <td>
                   <button class="btn btn-danger" onclick="deleteBookingOrRoomOrUser(${usersTab[i].id}, 'users')">Delete</button>
                   <button ${btnStyle} ${btnDisabled} ${btnClick} id="${btnId}">${btnText}</button>
                    </td>
                     </tr>
                     `;

            } else {
                content = content + ` <tr>
            <td>
                ${usersTab[i].id}
            </td>
            <td>
            ${usersTab[i].firstName} ${usersTab[i].lasttName}                         
            </td>
            <td>
                <h5>${usersTab[i].phoneNumber}</h5>
            </td>
            <td>
                <h5>${usersTab[i].email}</h5>
            </td>
            <td>
                <h5>${usersTab[i].role}</h5>
            </td>
           <td>
           <button class="btn btn-danger text-center" onclick="deleteBookingOrRoomOrUser(${usersTab[i].id}, 'users')">Delete</button>
            </td>
             </tr>
             `;
            }
        }
    }

    document.getElementById("usersDiv").innerHTML = content;
}

//fct pour afficher tous les houses pour l'admin
function displayAllHouses() {
    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");
    var content = "";

    for (let i = 0; i < housesTab.length; i++) {


        content = content + ` <tr>
        <td>
            ${housesTab[i].id}
        </td>
        <td>
       <h5> ${housesTab[i].houseName} </h5>                     
        </td>
        <td>
            <h5>${housesTab[i].houseCity}</h5>
        </td>
        <td>
            <h5>${housesTab[i].houseAddress}</h5>
        </td>
        <td>
            <h5 class="text-center">${housesTab[i].nbRooms}</h5>
        </td>
        <td>
            <h5>${findObjByKeyAndId(housesTab[i].idOwner, "users").firstName} ${findObjByKeyAndId(housesTab[i].idOwner, "users").lasttName}</h5>
        </td>
       <td>
       <button class="btn btn-danger" onclick="deleteHouse(${housesTab[i].id})">Delete</button>
        </td>
         </tr>
         `;
    }
    document.getElementById("housesDiv").innerHTML = content;
}

//fct pour afficher tous les chambres
function displayAllRooms() {
    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");
    var content = "";


    for (let i = 0; i < roomsTab.length; i++) {
        var house = findObjByKeyAndId(roomsTab[i].idHouse, "houses");

        content = content + ` <tr>
        <td>
            ${roomsTab[i].id}
        </td>
        <td>
        ${roomsTab[i].roomName}                     
        </td>
        <td>
            <h5>${roomsTab[i].price} dt</h5>
        </td>
        <td>
            <h5 class="ml-5">${roomsTab[i].capacite}</h5>
        </td>
        <td>
        <h5>${house.houseName}</h5>
        </td>
       <td>
       <button class="btn btn-danger" onclick="deleteBookingOrRoomOrUser(${roomsTab[i].id}, 'rooms')">Delete</button>
        </td>
         </tr>
         `;
    }
    document.getElementById("roomsDiv").innerHTML = content;
}
//fct pour afficher les bookings de chaque owner
function displayOwnerBookings() {
    var bookingsTab = JSON.parse(localStorage.getItem("bookings") || "[]");
    var connectedUserId = localStorage.getItem("connectedUserId");
    var content = "";
    var s = 0;

    for (let i = 0; i < bookingsTab.length; i++) {

        let btnId = `validateBooking${bookingsTab[i].id}`;//var dynamique puisque chaque user a un id de button ownerValidated1/ownerValidated6: si tous 
        // les boutons ont id="ownerValidated", on ne pourras modifier qu’un seul bouton (le premier trouvé), pas les autres. et aussi dans une boucle
        let isValidated = bookingsTab[i].status === "validated";
        let btnText = isValidated ? "Validated" : "Validate";
        let btnStyle = isValidated
            ? "style='background-color: green; color: white; border: none'"
            : "class='btn btn-warning'";
        let btnDisabled = isValidated ? "disabled" : "";
        let btnClick = isValidated ? "" : `onclick="validateBooking(${bookingsTab[i].id})"`;
        var foundedHouse = findObjByKeyAndId((findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").idHouse), "houses");

        if (foundedHouse.idOwner == connectedUserId) {

            s = s + Number(findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price * totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut));

            content = content + ` <tr>
                                    <td>
                                        ${bookingsTab[i].id}
                                    </td>
                                    <td>
                                    ${findObjByKeyAndId(bookingsTab[i].idClient, "users").firstName} ${findObjByKeyAndId(bookingsTab[i].idClient, "users").lasttName}                         
                                    </td>
                                  
                                    <td>
                                        <h5 class="text-center">${findObjByKeyAndId((findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").idHouse), "houses").houseName}</h5>
                                    </td>
                                    <td>
                                        <h5 class="text-center">${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").roomName}</h5>
                                    </td>
                                    <td>
                                        <h5>${bookingsTab[i].dateIn}</h5>
                                    </td>
                                    <td>
                                        <h5>${bookingsTab[i].dateOut}</h5>
                                    </td>
                                    <td>
                                        <h5 class="text-center">${totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut)}</h5>
                                    </td>
                                    <td>
                                        <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price}</h5>
                                    </td>
                                    <td>
                                        <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price * totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut)}</h5>
                                    </td>
                                    <td>
                                    <button ${btnStyle} ${btnDisabled} id="${btnId}" ${btnClick}>${btnText}</button>                               
                                    </td>
                                </tr>
                               `;
        }

    }

    document.getElementById("bookingOwner").innerHTML = content + `Total Sum : ${s}`;
}
//fct pour afficher les maisons de chaque owner
function displayOwnerHouses() {
    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");
    var connectedUserId = localStorage.getItem("connectedUserId");
    var content = "";

    for (let i = 0; i < housesTab.length; i++) {
        var foundedOwner = findObjByKeyAndId(housesTab[i].idOwner, "users");

        if (foundedOwner.id == connectedUserId) {
            content = content + ` <tr>
            <td>
                ${housesTab[i].id}
            </td>
            <td>
           <a class="no-hover" href="house-details-rooms.html?house=${housesTab[i].id}"> ${housesTab[i].houseName}  </a>                     
            </td>
            <td>
                <h5>${housesTab[i].houseCity}</h5>
            </td>
            <td>
                <h5>${housesTab[i].houseAddress}</h5>
            </td>
            <td>
                <h5 class="text-center">${housesTab[i].nbRooms}</h5>
            </td>
            
           
           <td>
           <button class="btn btn-danger" onclick="deleteHouse(${housesTab[i].id})">Delete</button>
           <button class="btn btn-warning" onclick="editHouse(${housesTab[i].id})">Edit</button>
           <button class="btn btn-primary" onclick="addRoomsButton(${housesTab[i].id})">Add Room</button>
            </td>
             </tr>
             `;
        }
    }
    document.getElementById("housesOwner").innerHTML = content;
}
//fct pour afficher les chambres de chaque owner
function displayOwnerRooms() {
    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");
    var connectedUserId = localStorage.getItem("connectedUserId");

    var content = "";


    for (let i = 0; i < roomsTab.length; i++) {

        var house = findObjByKeyAndId(roomsTab[i].idHouse, "houses");
        if (connectedUserId == house.idOwner) {

            content = content + ` <tr>
            <td>
                ${roomsTab[i].id}
            </td>
            <td>
            ${roomsTab[i].roomName}                     
            </td>
            <td>
                <h5>${roomsTab[i].price} </h5>
            </td>
            <td>
                <h5 class="text-center">${roomsTab[i].capacite}</h5>
            </td>
            <td>
            <h5 class="text-center">${house.houseName}</h5>
            </td>
           <td>
           <button class="btn btn-danger " onclick="deleteBookingOrRoomOrUser(${roomsTab[i].id}, 'rooms')">Delete</button>
           <button class="btn btn-warning" onclick="editRoom(${roomsTab[i].id})">Edit</button>
            </td>
             </tr>
             `;
        }

    }
    document.getElementById("roomsOwner").innerHTML = content;
}
//fct pour afficher les bookings du client
function displayMyBookings() {
    var bookingsTab = JSON.parse(localStorage.getItem("bookings") || "[]");
    var connectedUserId = localStorage.getItem("connectedUserId");
    var content = "";
    var s = 0;

    for (let i = 0; i < bookingsTab.length; i++) {

        if (bookingsTab[i].idClient == connectedUserId) {

            if (bookingsTab[i].statusClient == "pending") {

                s = s + Number(findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price * totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut));

                content = content + ` <tr>
           
            
            <td>
                <h5>${findObjByKeyAndId((findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").idHouse), "houses").houseName}</h5>
            </td>
            <td>
                <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").roomName}</h5>
            </td>
            <td>
                <h5>${bookingsTab[i].dateIn}</h5>
            </td>
            <td>
                <h5>${bookingsTab[i].dateOut}</h5>
            </td>
            <td>
                <h5 class="text-center">${totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut)}</h5>
            </td>
            <td>
                <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price}</h5>
            </td>
            <td>
                <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price * totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut)}</h5>
            </td>
            <td>
            <button class="btn btn-warning" disabled>Pending..</button>                               
            <button class="btn btn-danger" onclick="deleteBookingOrRoomOrUser(${bookingsTab[i].id}, 'bookings')">Cancel</button>                               
            </td>
            </tr>
             `;
            } else if (bookingsTab[i].statusClient == "validated") {

                s = s + Number(findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price * totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut));

                content = content + ` <tr>
           
            
            <td>
                <h5>${findObjByKeyAndId((findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").idHouse), "houses").houseName}</h5>
            </td>
            <td>
                <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").roomName}</h5>
            </td>
            <td>
                <h5>${bookingsTab[i].dateIn}</h5>
            </td>
            <td>
                <h5>${bookingsTab[i].dateOut}</h5>
            </td>
            <td>
                <h5 class="text-center">${totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut)}</h5>
            </td>
            <td>
                <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price}</h5>
            </td>
            <td>
                <h5>${findObjByKeyAndId(bookingsTab[i].idRoom, "rooms").price * totalNights(bookingsTab[i].dateIn, bookingsTab[i].dateOut)}</h5>
            </td>
            <td>
            <button class="btn btn-success" disabled >Validated</button>                               
            <button class="btn btn-danger" onclick="deleteBookingOrRoomOrUser(${bookingsTab[i].id}, 'bookings')">Cancel</button>                               
            </td>
            </tr>
             `;
            }

        }
    }
    document.getElementById("myBookings").innerHTML = content + `Total Sum : ${s}`;
}
//fct pour supprimer une reservation
function deleteBookingOrRoomOrUser(id, key) {
    var tab = JSON.parse(localStorage.getItem(key) || "[]");
    var pos;
    for (let i = 0; i < tab.length; i++) {
        if (id == tab[i].id) {
            pos = i;
            break;
        }
    }
    tab.splice(pos, 1);
    localStorage.setItem(key, JSON.stringify(tab));

    //si on supprime room on supprime tous les bookings concernés
    if (key === "rooms") {

        var bookingsTab = JSON.parse(localStorage.getItem("bookings") || "[]");
        for (let i = bookingsTab.length - 1; i >= 0; i--) {
            if (bookingsTab[i].idRoom == id) {
                bookingsTab.splice(i, 1);
            }
        }
        localStorage.setItem("bookings", JSON.stringify(bookingsTab));

    }

    location.reload();
}
//fct pour supprimer houses ==> supp ses rooms
function deleteHouse(idHouseD) {
    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");
    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");
    var bookingsTab = JSON.parse(localStorage.getItem("bookings") || "[]");
    var pos;
    for (let i = 0; i < housesTab.length; i++) {
        if (idHouseD == housesTab[i].id) {
            pos = i;
            break;
        }
    }
    housesTab.splice(pos, 1);

    var T = [];
    for (let i = roomsTab.length - 1; i >= 0; i--) {

        if (idHouseD == roomsTab[i].idHouse) {
            T.push(roomsTab[i].id);
            roomsTab.splice(i, 1);
        }
    }
    localStorage.setItem("houses", JSON.stringify(housesTab));
    localStorage.setItem("rooms", JSON.stringify(roomsTab));

    for (let i = bookingsTab.length - 1; i >= 0; i--) {
        for (let j = 0; j < T.length; j++) {
            if (bookingsTab[i].idRoom == T[j]) {
                bookingsTab.splice(i, 1);
            }
        }
    }
    localStorage.setItem("bookings", JSON.stringify(bookingsTab));

    location.reload();
}
//fct pour valider owner par admin
function validateOwner(userId) {
    var usersTab = JSON.parse(localStorage.getItem("users") || "[]");
    for (let i = 0; i < usersTab.length; i++) {
        if (userId === usersTab[i].id && usersTab[i].role === "owner") {
            if (usersTab[i].status == "not validated") {
                usersTab[i].status = "validated";
                break;
            }
        }
    }
    localStorage.setItem("users", JSON.stringify(usersTab));

    displayAllUsers();
}
//fct pour owner valider reservation
function validateBooking(bookingId) {

    var bookingsTab = JSON.parse(localStorage.getItem("bookings") || "[]");
    for (let i = 0; i < bookingsTab.length; i++) {

        let btnId = `validateBooking${bookingsTab[i].id}`;

        if (bookingId == bookingsTab[i].id && bookingsTab[i].status === "not validated" && bookingsTab[i].statusClient === "pending") {
            bookingsTab[i].status = "validated";
            bookingsTab[i].statusClient = "validated";

            localStorage.setItem("bookings", JSON.stringify(bookingsTab));

            if (bookingsTab[i].status === "validated" && bookingsTab[i].statusClient === "validated") {
                document.getElementById(btnId).innerHTML = "Validated";
                document.getElementById(btnId).style.color = "white";
                document.getElementById(btnId).style.backgroundColor = "green";
                document.getElementById(btnId).disabled = true;
            }
            break;
        }
    }
}

//fct pour button add Rooms
function addRoomsButton(houseId) {
    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");


    for (let i = 0; i < housesTab.length; i++) {
        if (houseId == housesTab[i].id) {
            localStorage.setItem("displayedHouseId", housesTab[i].id);
            break;
        }
    }
    window.open("./add-rooms.html", "_self");
}
//fct pour modifier room or house
function editRoom(roomId) {
    var room = findObjByKeyAndId(roomId, "rooms");


    var content = `<div class="login_form_inner">
            <h3>Edit Room</h3>
            <div class="row login_form">
                <div class="col-md-6 form-group">
                    <input type="file" class="form-control" id="imgEdited" value ="${room.roomImg}">
                </div>
                <div class="col-md-6 form-group">
                    <input type="text" class="form-control" id="nameEdited" value ="${room.roomName}">
                </div>
                <div class="col-md-6 form-group">
                    <input type="number" class="form-control" id="capEdited" value ="${room.capacite}">
                </div>
                <div class="col-md-6 form-group">
                    <input type="number" class="form-control" id="priceEdited" value ="${room.price}">
                </div>
                <div class="col-md-6 form-group">
                <textarea id="descriptEdited" cols="60">${room.descriptRoom}</textarea>
                </div>
                <div class="col-md-8 form-group">
                    <button type="submit" value="submit" class="btn btn-primary" onclick="validateAfterEdit(${roomId})">Validate</button>
                </div>
            </div>
         </div>`;
    document.getElementById("EditRoom").innerHTML = content;
}

function editHouse(houseId) {
    var house = findObjByKeyAndId(houseId, "houses");


    var content = `<div class="login_form_inner">
            <h3>Edit Your House</h3>
            <div class="row login_form">
                <div class="col-md-6 form-group">
                    <input type="file" class="form-control" id="imgEdited" value ="${house.imgHouse}">
                </div>
                <div class="col-md-6 form-group">
                    <input type="text" class="form-control" id="nameEdited" value ="${house.houseName}">
                </div>
                <div class="col-md-6 form-group">
                    <input type="number" class="form-control" id="nbEdited" value ="${house.nbRooms}">
                </div>
                <div class="col-md-6 form-group">
                <textarea id="descriptEdited" cols="60">${house.houseDescript}</textarea>
                </div>
                <div class="col-md-8 form-group">
                    <button type="submit" value="submit" class="btn btn-primary" onclick="validateAfterEditHouse(${houseId})">Validate</button>
                </div>
            </div>
         </div>`;
    document.getElementById("EditHouse").innerHTML = content;
}

function validateAfterEdit(roomId) {

    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");
    var foundedRoom;

    var imgEdited = document.getElementById("imgEdited").value;
    var nameEdited = document.getElementById("nameEdited").value;
    var capEdited = document.getElementById("capEdited").value;
    var priceEdited = document.getElementById("priceEdited").value;
    var descriptEdited = document.getElementById("descriptEdited").value;

    for (let i = 0; i < roomsTab.length; i++) {
        if (roomId == roomsTab[i].id) {
            foundedRoom = roomsTab[i];
            break;
        }
    }

    if (foundedRoom) {
        foundedRoom.roomImg = replaceCh(imgEdited);
        foundedRoom.roomName = nameEdited;
        foundedRoom.capacite = capEdited;
        foundedRoom.price = priceEdited;
        foundedRoom.descriptRoom = descriptEdited;
        localStorage.setItem(("rooms"), JSON.stringify(roomsTab));
    }
    location.reload();
}
//validate modif for house
function validateAfterEditHouse(houseId) {

    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");
    var foundedHouse;

    var imgEdited = document.getElementById("imgEdited").value;
    var nameEdited = document.getElementById("nameEdited").value;
    var nbEdited = document.getElementById("nbEdited").value;
    var descriptEdited = document.getElementById("descriptEdited").value;

    for (let i = 0; i < housesTab.length; i++) {
        if (houseId == housesTab[i].id) {
            foundedHouse = housesTab[i];
            break;
        }
    }

    if (foundedHouse) {
        foundedHouse.imgHouse = replaceCh(imgEdited);
        foundedHouse.houseName = nameEdited;
        foundedHouse.nbRooms = nbEdited;
        foundedHouse.houseDescript = descriptEdited;
        localStorage.setItem(("houses"), JSON.stringify(housesTab));
    }
    location.reload();
}
function profile() {
    var connectedUserId = localStorage.getItem("connectedUserId");

    var findedUser = findObjByKeyAndId(connectedUserId, "users");
    var content = "";

    if (findedUser && findedUser.role == "client" || findedUser.role == "owner") {
        content = content + `
        <div class=" row" style="margin-left: 30%;">
             <div ><img class="mr-5 my-3 rounded-circle shadow-lg" src="${findedUser.img}" alt="Img profile" width="300px" height="300px"></div>
            <div class=" mt-4">  
                <h6 class="my-4"><strong>Name:</strong> ${findedUser.firstName} ${findedUser.lasttName}</h6>
                <h6 class="mb-4"><strong>Phone:</strong> ${findedUser.phoneNumber}</h6>
                <h6 class="mb-4"><strong>Email Adress:</strong> ${findedUser.email}</h6>
                <h6 class="mb-4"><strong>Password:</strong> ${findedUser.pwd}</h6>
                <button class="btn btn-warning mb-2" onclick="editProfile(${findedUser.id})">Edit Profile</button>

            </div>
        </div>`;
    }

    document.getElementById("profileDiv").innerHTML = content;
}

//fct pour modif profile
function editProfile(userId) {
    var user = findObjByKeyAndId(userId, "users");


    var content = `
    <div class="row login_form">
        <div class="col-md-12 form-group">
            <input type="file" class="form-control" id="imgEdited" value ="${user.img}">
        </div>
        <div class="col-md-12 form-group">
            <input type="text" class="form-control" id="fnEdited" value ="${user.firstName}">
        </div>
        <div class="col-md-12 form-group">
            <input type="text" class="form-control" id="lnEdited" value ="${user.lasttName}">
        </div>
        <div class="col-md-12 form-group">
            <input type="number" class="form-control" id="phoneEdited" value ="${user.phoneNumber}">
        </div>
        <div class="col-md-12 form-group">
            <input type="email" class="form-control" id="emailEdited" value ="${user.email}">
        </div>
        <div class="col-md-12 form-group">
            <input type="text" class="form-control" id="pwdEdited" value ="${user.pwd}">
        </div>
        <div class="col-md-12 form-group">
            <button type="submit" class="btn btn-primary" onclick="validateAfterEditUser(${user.id})">Validate</button>
        </div>
    </div>
`;
    document.getElementById("EditProfile").innerHTML = content;
}
function validateAfterEditUser(userId) {

    var usersTab = JSON.parse(localStorage.getItem("users") || "[]");
    var foundedUser;

    var imgEdited = document.getElementById("imgEdited").value;
    var fnEdited = document.getElementById("fnEdited").value;
    var lnEdited = document.getElementById("lnEdited").value;
    var pnEdited = document.getElementById("phoneEdited").value;
    var emailEdited = document.getElementById("emailEdited").value;
    var pwdEdited = document.getElementById("pwdEdited").value;

    for (let i = 0; i < usersTab.length; i++) {
        if (userId == usersTab[i].id) {
            foundedUser = usersTab[i];
            break;
        }
    }

    if (foundedUser) {
        foundedUser.img = replaceCh(imgEdited);
        foundedUser.firstName = fnEdited;
        foundedUser.lasttName = lnEdited;
        foundedUser.phoneNumber = pnEdited;
        foundedUser.email = emailEdited;
        foundedUser.pwd = pwdEdited;
        localStorage.setItem(("users"), JSON.stringify(usersTab));
    }
    location.reload();
}
// fct search bar
console.log("Le script est chargé !");

function isRoomAvailable(roomId, dateIn, dateOut, bookings) {
    return !bookings.some(b =>
        b.idRoom == roomId &&
        b.status === "validated" &&
        (new Date(dateIn) < new Date(b.dateOut)) &&
        (new Date(dateOut) > new Date(b.dateIn))
    );
}



function afficherMaisons(maisons) {
    const listings = document.getElementById("listings");
    listings.innerHTML = "";

    if (maisons.length === 0) {
        listings.innerHTML = "<p>Aucune maison trouvée selon vos critères.</p>";
        return;
    }

    maisons.forEach(maison => {
        let html = `
            <div class="col-lg-3 col-md-6 mb-2">
                <img src="${maison.imgHouse}" alt="house photo" class="shadow-lg mb-2" width="350px" height="350px" style="border-radius: 10px;">
                <div>
                    <h4>${maison.houseName}</h4>
                    <table>
                        <tbody>
                            <tr><td>Rooms Number: ${maison.nbRooms}</td></tr>
                            <tr><td>City: ${maison.houseCity}</td></tr>
                            <tr><td>Address: ${maison.houseAddress}</td></tr>
                            <tr><td>${maison.houseDescript}</td></tr>
                        </tbody>
                    </table>
                    <button class="btn btn-dark mb-2" onclick="goToDisplay(${maison.id})">More Details</button>
                </div>
            </div>
        `;

        listings.innerHTML += html;
    });
}



function initialiserRecherche() {
    let departPicker;

    flatpickr("#arriveeText", {
        altInput: true,
        altFormat: "j F Y",
        dateFormat: "Y-m-d",
        minDate: "today",
        onChange: function (selectedDates, dateStr) {
            if (departPicker) departPicker.set("minDate", dateStr);
        }
    });

    departPicker = flatpickr("#departText", {
        altInput: true,
        altFormat: "j F Y",
        dateFormat: "Y-m-d",
        minDate: "today"
    });

    const form = document.getElementById("searchForm");
    const errorDiv = document.getElementById("error");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const destination = document.getElementById("destination").value.trim().toLowerCase();
        const arrivee = document.getElementById("arriveeText").value;
        const depart = document.getElementById("departText").value;
        const voyageurs = parseInt(document.getElementById("voyageurs").value);

        if (!destination || !arrivee || !depart || isNaN(voyageurs)) {
            errorDiv.innerHTML = "Veuillez remplir tous les champs de recherche.";
            return;
        } else {
            errorDiv.innerHTML = "";
        }

        const houses = JSON.parse(localStorage.getItem("houses")) || [];
        const rooms = JSON.parse(localStorage.getItem("rooms")) || [];
        const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

        localStorage.setItem("selectedDateIn", arrivee);
        localStorage.setItem("selectedDateOut", depart);
        localStorage.setItem("selectedVoyageurs", voyageurs);

        const result = [];

        houses.forEach(house => {
            if (!house.houseCity.toLowerCase().includes(destination)) return;

            const houseRooms = rooms.filter(r => r.idHouse == house.id);
            const availableRooms = houseRooms.filter(room =>
                isRoomAvailable(room.id, arrivee, depart, bookings)
            );

            const suitableRooms = availableRooms.filter(r => parseInt(r.capacite) >= voyageurs);

            if (suitableRooms.length > 0) {
                result.push({ ...house });
            }
        });

        afficherMaisons(result);
    });
}


document.addEventListener("DOMContentLoaded", () => {
    initialiserRecherche();
});






//fct search
function search() {
    var ch = document.getElementById("search-input").value.toLowerCase();
    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");
    var content = "";
    for (let i = 0; i < housesTab.length; i++) {
        /* if (productsTab[i].productName == ch) {
           content =...
       }*/
        var pr = housesTab[i].houseName.toLowerCase();
        var SearchCity = housesTab[i].houseCity.toLowerCase();

        if (pr.includes(ch) || SearchCity.includes(ch)) {

            content = content + `
<div class="col-lg-3 col-md-6 mb-2">
                    <div >
                        <img src="${housesTab[i].imgHouse}" alt="" width="300px" height="350px" class="shadow-lg mb-3" style=" border-radius: 10px;">
                        <div class="ri-text ">
                            <h4>${housesTab[i].houseName}</h4>
                            <table>
                                <tbody>
                                    <tr>
                                        <td >Rooms Number: ${housesTab[i].nbRooms}</td>
                                    </tr>
                                    <tr>
                                        <td >City: ${housesTab[i].houseCity}</td>
                                    </tr>
                                    <tr>
                                        <td >Address: ${housesTab[i].houseAddress}</td>
                                    </tr>
                                    <tr>
                                        <td>${housesTab[i].houseDescript}</td>
                                    </tr>
                                </tbody>
                            </table>
                            <button class="btn btn-dark" target="_self" onclick="goToDisplay(${housesTab[i].id})">More Details</button>
                            </div>
                    </div>
                </div>`;


        }
    }
    //console.log("here search : ", content);
    document.getElementById("search").innerHTML = content || `<p style="color:red">Aucun produit trouvé</p>`;
}

//fct pour deconnecter
function logout() {

    localStorage.removeItem("connectedUserId");

    location.replace("login.html");
}
//fct pour generer header
function generatedHeader() {

    var content = "";

    //recup l'id de connected user

    var connectedUserId = localStorage.getItem("connectedUserId");

    var foundedUser = findObjByKeyAndId(connectedUserId, "users");

    if (connectedUserId) {
        //user cnct
        if (foundedUser.role == "client") {

            //client
            content = `<ul>
                       <li><a href="./index.html">Home</a></li>
                       <li><a href="./houses.html">Houses</a></li>
                       <li><a href="./search.html">Search</a></li>
                       <li><a href="./client-cart.html">My Bookings</a></li>
                       <li><a href="./profile.html">Hello ${foundedUser.firstName}</a></li>
                       <li><a href="./contact.html">Contact</a></li>
                       <li><button class="btn btn-danger" onclick="logout()">Logout</button></li>
                       </ul>`;

        } else if (foundedUser.role == "owner") {

            //store
            content = `<ul>
                       <li><a href="./houses-owner.html">Home</a></li>
                       <li><a href="./add-houses.html">Add House</a></li>
                       <li><a href="./add-rooms-dbrd.html">Add Rooms</a></li>
                       <li><a href="./dashboard-owner.html">Dashboard</a></li>
                       <li><a href="./profile.html">Hello Owner ${foundedUser.firstName}</a></li>
                       <li><a href="./contact.html">Contact</a></li>
                       <li><button class="btn btn-danger" onclick="logout()">Logout</button></li>
                       </ul>`;

        } else {

            //admin
            content = `  <ul>
                       <li ><a href="./index.html">Home</a></li>
                       <li><a href="./dashboard-admin.html">Dashboard</a></li>
                       <li><button class="btn btn-danger" onclick="logout()">Logout</button></li>
                       </ul>`;
        }

    } else {
        //user not conncted
        content = `<ul>
							<li><a href="index.html">Home</a></li>
                            <li><a href="./houses.html">Houses</a></li>
                            <li><a href="./search.html">Search</a></li>
							<li><a href="contact.html">Contact Us</a></li>
							<li>Are you a <a href="signup.html">Client</a> Or <a href="signup-owner.html">Owner</a></li>
							<li><a href="login.html">Login</a></li>
						</ul>`;

    }
    document.getElementById("dynamicHeader").innerHTML = content;

}
//fct pour affiches les rooms d'un house a partir du dashboardowner
function displayDashbordOwnerHouseRooms() {
    var params = new URLSearchParams(window.location.search);//lire tous les parametres de l'url
    var houseId = params.get("house");//.get recupere la valeur de parametre house dans l'url et on mettre dans houseId

    if (!houseId) {
        //console.error("Aucun ID de maison dans l'URL");
        return;
    }

    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");
    var content = "";
    content = content + `
    <h4 class="text-center mb-5">Welcome to<span class="text-primary fst-italic">  " ${findObjByKeyAndId(houseId, "houses").houseName} "</span> Guest House</h4>
          
   <div class="row">
     `;
    for (let i = 0; i < roomsTab.length; i++) {
        if (roomsTab[i].idHouse == houseId) {
            content = content + `
            <div class="col-lg-3 col-md-6 mb-2">
            <div class="hp-room-item set-bg shadow-lg" data-setbg="${roomsTab[i].roomImg}" style=" border-radius: 10px;">
                <div class="hr-text">
                    <h3>${roomsTab[i].roomName}</h3>
                    <h2>${roomsTab[i].price}dt<span>/Pernight</span></h2>
                    <table>
                        <tbody>
                            <tr>
                                <td class="r-o">Capacité:</td>
                                <td>${roomsTab[i].capacite}</td>
                            </tr>
                            <tr>
                                <td class="r-o">Services:</td>
                                <td>Wifi, Television, Bathroom,...</td>
                            </tr>
                            <tr>
                                <td class="r-o">Options:</td>
                                <td>pet care, Baby-sitting, Bowl or basket provided..</td>
                            </tr>
                        </tbody>
                    </table>
                    <button class="btn btn-dark" target="_self" onclick="goToDisplayRoom(${roomsTab[i].id})">More Details</button>
                </div>
            </div>
        </div>
       `;

        }
    }
    content += `</div>`; // Fin de la row

    document.getElementById("houseDetails").innerHTML = content;
}
//fct pour inserer l'image
function replaceCh(ch) {

    var newCH = ch.replace(/[\\/]+/g, '/');

    var path = newCH.replace("fakepath", "Users/user/OneDrive/Bureau/project1/sona-master/img");

    return path;
}

//fct pr ajouter une chambre depuis dashboard owner
function addRoomsDashboard() {
    //recup données
    console.log("addRoomsDashboard called");
    var guestHouseSelected = document.getElementById("guestHouse").value;
    var roomImg = document.getElementById("imgRoom").value;
    var roomName = document.getElementById("nameRoom").value;
    var capacite = document.getElementById("capacityRoom").value;
    var price = document.getElementById("priceRoom").value;
    var descriptRoom = document.getElementById("descriptRoom").value;

    console.log("house selected", guestHouseSelected);

    if (!guestHouseSelected) {
        document.getElementById("saveRoom").innerHTML = "Please select a house.";
        document.getElementById("saveRoom").style.color = "red";
        return;
    }
    //nb rooms pour chaque maison doit <= 5
    var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");


    var isValidNbAdded = nbRoomsAddedToHouse(guestHouseSelected);
    if (!isValidNbAdded) {
        document.getElementById("saveRoom").innerHTML = "Every house must have maximum 5 rooms !";
        document.getElementById("saveRoom").style.color = "red";
    } else {
        document.getElementById("saveRoom").innerHTML = "";
    }

    //length name
    var isRoomNameValid = checkLength(roomName, 4);
    if (!isRoomNameValid) {
        document.getElementById("nmErreur").innerHTML = "Name must have at least 4 caracters !";
        document.getElementById("nmErreur").style.color = "red";
    } else {
        document.getElementById("nmErreur").innerHTML = "";
    }


    //capacity et price doit etre nb >0

    if (isRoomNameValid && capacite > 0 && price > 0 && isValidNbAdded && guestHouseSelected) {

        //var roomsTab = JSON.parse(localStorage.getItem("rooms") || "[]");

        //json object
        var room = {
            id: generatedId(roomsTab),
            roomImg: replaceCh(roomImg),
            idHouse: guestHouseSelected,
            roomName: roomName,
            capacite: capacite,
            price: price,
            descriptRoom: descriptRoom,
        };
        roomsTab.push(room);
        localStorage.setItem("rooms", JSON.stringify(roomsTab));

        location.reload();
    }
}
//fct remplir automatiquement select par les maisons lors de chargement de la page
// Exécute une fonction dès que le DOM est prêt (plus rapide que window.onload, qui attend que tout soit chargé).
document.addEventListener("DOMContentLoaded", function () {
    rempSelect();
});

function rempSelect() {

    var connectedUserId = localStorage.getItem("connectedUserId");
    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");
    var select = document.getElementById("guestHouse");

    if (!select) {
        // console.error("guestHouse select not found!");
        return;
    }

    // select.innerHTML = "";
    for (let i = 0; i < housesTab.length; i++) {

        if (connectedUserId == housesTab[i].idOwner) {
            var option = document.createElement("option");
            option.value = housesTab[i].id;
            option.text = housesTab[i].houseName;
            select.appendChild(option);

        }
    }
    select.style.display = "block";//rend l’élément select visible

    console.log("house selected", select);
    console.log("connectedUserId:", connectedUserId);
    console.log("housesTab:", housesTab);
}
// fct pour afficher les maisons de chaque owner
function housesOwner() {
    var housesTab = JSON.parse(localStorage.getItem("houses") || "[]");
    var connectedUserId = localStorage.getItem("connectedUserId");

    var content = "";

    for (let i = 0; i < housesTab.length; i++) {

        if (connectedUserId == housesTab[i].idOwner) {
            content = content + `
            <div class="col-lg-3 col-md-6 mb-2 ">
              <img src="${housesTab[i].imgHouse}" alt="house photo" class=" shadow-lg mb-3" width="350px" height="350px" style=" border-radius: 10px;">
              <div>
                 <h4>${housesTab[i].houseName}</h4>
                 <table>
                     <tbody>
                         <tr>
                             <td >Rooms Number: ${housesTab[i].nbRooms}</td>
                         </tr>
                         <tr>
                             <td >City: ${housesTab[i].houseCity}</td>
                         </tr>
                         <tr>
                             <td >Address: ${housesTab[i].houseAddress}</td>
                         </tr>
                         <tr>
                             <td>${housesTab[i].houseDescript}</td>
                         </tr>
                     </tbody>
                 </table>
                 <button class="btn btn-dark mb-2" target="_self" onclick="goToDisplay(${housesTab[i].id})">More Details</button>
                 </div>
             </div>`;
        }


    }
    document.getElementById("housesOwner").innerHTML = content;

}




