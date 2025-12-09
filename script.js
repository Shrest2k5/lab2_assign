$(document).ready(function () {

    $("#regForm").submit(function (e) {
        e.preventDefault();

        let name = $("#name").val().trim();
        let phone = $("#phone").val().trim();
        let email = $("#email").val().trim();
        let gender = $("#gender").val();
        let address = $("#address").val().trim();

        if (!name || !phone || !email || !gender || !address) {
            alert("Please fill all the fields.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Phone number must be 10 digits.");
            return;
        }

        $(".form-card").hide();

        $("body").append(`
            <div class="success-card">
                <h2 class="title">Registration Successful 🎉</h2>

                <div class="output">
                    <p><span>Name:</span> ${name}</p>
                    <p><span>Phone:</span> ${phone}</p>
                    <p><span>Email:</span> ${email}</p>
                    <p><span>Gender:</span> ${gender}</p>
                    <p><span>Address:</span> ${address}</p>
                </div>

                <button class="btn" onclick="window.location.reload()">Submit Another</button>
            </div>
        `);
    });

});
