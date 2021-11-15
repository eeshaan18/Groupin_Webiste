var appUrl = 'https://www.groupin.app/ajax-request.php';

function submit_early_access(formid){
    var flag = 1;
    $('#div_' + formid + ' .errors').html('').show();
    var email_address = $('#' + formid + ' #email_address').val();
    if (email_address == "") {
        $('#div_'+formid+' #email_address').html('This field is required');
        flag = 0;
    }
    if (flag == 0) {
        return false;
    } else {
        $(".btnsubmit").prop("disabled", true);
        $.ajax({
            url: appUrl,
            type: 'post',
            data: '&nodename=earlyaccess&email_address' + email_address,
            success: function (response) {
                $("#" +formid+ " .btnsubmit").prop("disabled", false);
                try {
                    var obj = $.parseJSON(response);
                    if (obj.status == 'success') {
                        $('#' + formid)[0].reset();
                        if (obj.message != undefined && obj.message != "") {
                            alert(obj.message);
                        }
                    } else {
                        $.each(obj['errors'], function (key, value) {
                            $('#div_' + formid + ' #error_' + key).html(value);
                        });
                        if (obj.message != undefined && obj.message != "") {
                            alert(obj.message);
                        }
                    }
                } catch (e) {
                    $("#" +formid+ " .btnsubmit").prop("disabled", false);
                    return false;
                }
            }
        });
    }
}


function send_contact_us(formid) {
    var flag = 1;
    $('#' + formid + ' .errors').html('').show();
    var fullname = $('#' + formid + ' #fullname').val();
    var emailaddress = $('#' + formid + ' #emailaddress').val();
    var mobilenumber = $('#' + formid + ' #mobilenumber').val();
    var message = $('#' + formid + ' #message').val();
    if (fullname == "") {
        $('#error_fullname').html('This field is required');
        flag = 0;
    }
    if (emailaddress == "") {
        $('#error_emailaddress').html('This field is required');
        flag = 0;
    }
    if (mobilenumber == "") {
        $('#error_mobilenumber').html('This field is required');
        flag = 0;
    }
    if (message == "") {
        $('#error_message').html('This field is required');
        flag = 0;
    }
    if (flag == 0) {
        return false;
    } else {
        $("#"+formid+" .btnsubmit").prop("disabled", true);
        $.ajax({
            url: appUrl,
            type: 'post',
            data: '&nodename=contactus&fullname=' + fullname + '&emailaddress=' + emailaddress + '&mobilenumber=' + mobilenumber + '&message=' + message,
            success: function (response) {
                $(".btnsubmit").prop("disabled", false);
                try {
                    var obj = $.parseJSON(response);
                    if (obj.status == 'success') {
                        $('#' + formid)[0].reset();
                        if (obj.message != undefined && obj.message != "") {
                            alert(obj.message);
                        }
                    } else {
                        $.each(obj['errors'], function (key, value) {
                            $('#' + formid + ' #error_' + key).html(value);
                        });
                        if (obj.message != undefined && obj.message != "") {
                            alert(obj.message);
                        }
                    }
                } catch (e) {
                    $("#"+formid+" .btnsubmit").prop("disabled", false);
                    return false;
                }
            }
        });
    }
}

function submit_enquiry(formid) {
    var flag = 1;
    $('#' + formid + ' .errors').html('').show();
    var enq_full_name = $('#' + formid + ' #enq_full_name').val();
    var enq_mobile_number = $('#' + formid + ' #enq_mobile_number').val();
    var enq_email_address = $('#' + formid + ' #enq_email_address').val();
    var enq_purpose = $('#' + formid + ' #enq_purpose').val();
    var enq_message = $('#' + formid + ' #enq_message').val();
    var enq_partner_type = $('#' + formid + ' #enq_partner_type').val();
    if (enq_full_name == "") {
        $('#error_enq_full_name').html('This field is required');
        flag = 0;
    }
    if (enq_mobile_number == "") {
        $('#error_enq_mobile_number').html('This field is required');
        flag = 0;
    }
    if (enq_email_address == "") {
        $('#error_enq_email_address').html('This field is required');
        flag = 0;
    }
    if (enq_partner_type == "") {
        $('#error_enq_partner_type').html('This field is required');
        flag = 0;
    }
    if (enq_message == "") {
        $('#error_enq_message').html('This field is required');
        flag = 0;
    }
    if (flag == 0) {
        return false;
    } else {
        $("#"+formid+" .btnsubmit").prop("disabled", true);
        $.ajax({
            url: appUrl,
            type: 'post',
            data: '&nodename=enquiry&enq_full_name=' + enq_full_name + '&enq_mobile_number=' + enq_mobile_number + '&enq_email_address=' + enq_email_address + '&enq_purpose=' + enq_purpose + '&enq_message=' + enq_message + '&enq_partner_type=' + enq_partner_type,
            success: function (response) {
                $(".formsubmited").prop("disabled", false);
                try {
                    var obj = $.parseJSON(response);
                    if (obj.status == 'success') {
                        $('#' + formid)[0].reset();
                        if (obj.message != undefined && obj.message != "") {
                            alert(obj.message);
                        }
                    } else {
                        $.each(obj['errors'], function (key, value) {
                            $('#' + formid + ' #error_' + key).html(value);
                        });
                        if (obj.message != undefined && obj.message != "") {
                            alert(obj.message);
                        }
                    }
                } catch (e) {
                    $("#"+formid+" .btnsubmit").prop("disabled", false);
                    return false;
                }
            }
        });
    }
}

function submit_job_application(formid) {
    var flag = 1;
    $('#' + formid + ' .errors').html('').show();
    var name = $('#' + formid + ' #name').val();
    var email_address = $('#' + formid + ' #email_address').val();
    var mobile_number = $('#' + formid + ' #mobile_number').val();
    var experience = $('#' + formid + ' #experience').val();
    var resume = $('#' + formid + ' #resume').val();
    if (name == "") {
        $('#error_name').html('This field is required');
        flag = 0;
    }
    if (email_address == "") {
        $('#error_email_address').html('This field is required');
        flag = 0;
    }
    if (mobile_number == "") {
        $('#error_mobile_number').html('This field is required');
        flag = 0;
    }
    if (experience == "") {
        $('#error_experience').html('This field is required');
        flag = 0;
    }
    if (resume == "") {
        $('#error_resume').html('This field is required');
        flag = 0;
    }
    if (flag == 0) {
        return false;
    } else {
        var formData = new FormData($("form#" + formid)[0]);
        formData.append('nodename', 'careers');
        $.ajax({
            url: appUrl,
            type: 'post',
            data: formData,
            async: false,
            cache: false,
            contentType: false,
            processData: false,
            success: function (response) {
                $(".formsubmited").prop("disabled", false);
                try {
                    var obj = $.parseJSON(response);
                    if (obj.status == 'success') {
                        $('#' + formid)[0].reset();
                        if (obj.message != undefined && obj.message != "") {
                            alert(obj.message);
                        }
                    } else {
                        $.each(obj['errors'], function (key, value) {
                            $('#' + formid + ' #error_' + key).html(value);
                        });
                        if (obj.message != undefined && obj.message != "") {
                            alert(obj.message);
                        }
                    }
                } catch (e) {
                    $(".formsubmited").prop("disabled", false);
                    return false;
                }
            }
        });
    }
}