<?php
if(!$_POST){
    header("Location: https://groupin.app/"); 
    die;
}
require 'curl.php';
require 's3bucket.php';
defined('API_URL') || define('API_URL', 'https://partners.groupin.app/api/');
defined('API_KEY') || define('API_KEY', 'Grt!@1298#dser#E');
/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

 /*
*=======================================================
* Update Contact us 
*========================================================
*/
if (isset($_POST['nodename']) && $_POST['nodename']=="contactus") {
    $errorsArray = [];
    if($_POST['fullname']==""){
        $errorsArray['fullname'] = 'Name is required';
    }
    if($_POST['emailaddress']==""){
        $errorsArray['emailaddress'] = 'E-mail is required';
    }
    if($_POST['mobilenumber']==""){
        $errorsArray['mobilenumber'] = 'Mobile number is required';
    }
    if($_POST['message']==""){
        $errorsArray['message'] = 'Share your message';
    }
    
    if(count($errorsArray)>0){
        $output['status'] = 'error';
        $output['errors'] = $errorsArray;
        echo json_encode($output, JSON_UNESCAPED_SLASHES);
    }else{
        $curl = new Curl();
        $curl->setUrl(API_URL.'contactus/addcontactus');
        $curl->setReturnTransfer(true);
        $curl->setPostData('access_key',API_KEY);
        $curl->setPostData('fullname',$_POST['fullname']);
        $curl->setPostData('emailaddress',$_POST['emailaddress']);
        $curl->setPostData('mobilenumber',$_POST['mobilenumber']);
        $curl->setPostData('message',$_POST['message']);
        $curl->setOutputType('AR');
        $curl->setCustomMethod('POST');
        $response = $curl->callCurl();
        if($response['status']=='success'){
            $output['status'] = 'success';
            $output['message'] = 'Successfully received your contact information. Our GroupIN team get in touch with you.';
        }else{
            $output['status'] = 'error';
            $output['message'] = 'Sorry! try again after some time';
        }
        echo json_encode($output, JSON_UNESCAPED_SLASHES);
        die;
    }
}

 /*
*=======================================================
* Update Enquiry
*========================================================
*/

if (isset($_POST['nodename']) && $_POST['nodename']=="enquiry") {

    $errorsArray = [];
    if($_POST['enq_full_name']==""){
        $errorsArray['enq_full_name'] = 'Please write your name';
    }
    if($_POST['enq_mobile_number']==""){
        $errorsArray['enq_mobile_number'] = 'Mobile number not provided';
    }
    if($_POST['enq_email_address']==""){
        $errorsArray['enq_email_address'] = 'E-mail not provided';
    }
    if($_POST['enq_partner_type']==""){
        $errorsArray['enq_partner_type'] = 'Select your partnership';
    }
    if($_POST['enq_message']==""){
        $errorsArray['enq_message'] = 'Share your Enquiry';
    }
    if(count($errorsArray)>0){
        $output['status'] = 'error';
        $output['errors'] = $errorsArray;
        echo json_encode($output, JSON_UNESCAPED_SLASHES);
    }else{
        $curl = new Curl();
        $curl->setUrl(API_URL.'enquiry/send-enquiry');
        $curl->setReturnTransfer(true);
        $curl->setPostData('access_key',API_KEY);
        $curl->setPostData('enq_partner_type',$_POST['enq_partner_type']);
        $curl->setPostData('enq_full_name',$_POST['enq_full_name']);
        $curl->setPostData('enq_email_address',$_POST['enq_email_address']);
        $curl->setPostData('enq_mobile_number',$_POST['enq_mobile_number']);
        $curl->setPostData('enq_purpose',$_POST['enq_purpose']);
        $curl->setPostData('enq_message',$_POST['enq_message']);
        $curl->setOutputType('AR');
        $curl->setCustomMethod('POST');
        $response = $curl->callCurl();
        if($response['status']=='success'){
            $output['status'] = 'success';
            $output['message'] = 'Successfully received your enquiry. Our GroupIN Expert will get in touch with you.';
        }else{
            $output['status'] = 'error';
            $output['message'] = 'Sorry! try again after some time';
        }
        echo json_encode($output, JSON_UNESCAPED_SLASHES);
        die;
    }
}

 /*
*=======================================================
* Update Careers
*========================================================
*/

if (isset($_POST['nodename']) && $_POST['nodename']=="careers") {
    $errorsArray = [];
    
    if($_POST['name']==""){
        $errorsArray['name'] = 'Your name is required';
    }
    if($_POST['mobile_number']==""){
        $errorsArray['mobile_number'] = 'Mobile number is required';
    }
    if($_POST['email_address']==""){
        $errorsArray['email_address'] = 'Your email address is required';
    }
    if($_POST['experience']==""){
        $errorsArray['experience'] = 'You have to give your experience';
    }
    if($_FILES['resume']['name']==""){
        $errorsArray['resume'] = 'Resume not uploaded';
    }
    
    if(count($errorsArray)>0){
        $output['status'] = 'error';
        $output['errors'] = $errorsArray;
        echo json_encode($output, JSON_UNESCAPED_SLASHES);
    }else{
        $s3Bucket = new S3bucket(); 
        $keyName =   'resumes/' . preg_replace('/[^a-zA-Z0-9_.:-]/', '',  microtime()) . '_' . preg_replace('/[^a-zA-Z0-9_.:-]/', '', $_FILES['resume']['name']);
        $bucketOptions = array(
            'keyName' => $keyName,
            'file' => $_FILES['resume']['tmp_name']
        );
        $res = $s3Bucket->upload($bucketOptions);
        $resume = "";
        if($res['status']=='Ok'){
            $resume = $res['url'];
        }
        
        $curl = new Curl();
        $curl->setUrl(API_URL.'careers/apply-job');
        $curl->setReturnTransfer(true);
        $curl->setPostData('access_key',API_KEY);
        $curl->setPostData('name',$_POST['name']);
        $curl->setPostData('mobile_number',$_POST['mobile_number']);
        $curl->setPostData('email_address',$_POST['email_address']);
        $curl->setPostData('position',$_POST['position']);
        $curl->setPostData('experience',$_POST['experience']);
        $curl->setPostData('resume',$resume);
        $curl->setOutputType('AR');
        $curl->setCustomMethod('POST');
        $response = $curl->callCurl();
        if($response['status']=='success'){
            $output['status'] = 'success';
            $output['message'] = 'Successfully received your resume. Our GroupIN HR Team will get in touch with you.';
        }else{
            $output['status'] = 'error';
            $output['message'] = 'Sorry! try again after some time';
        }
        echo json_encode($output, JSON_UNESCAPED_SLASHES);
        die;
    }
}

 /*
*=======================================================
* Update Early Access
*========================================================
*/

if (isset($_POST['nodename']) && $_POST['nodename']=="earlyaccess") {
    $errorsArray = [];
    
    if($_POST['email_address']==""){
        $errorsArray['email_address'] = 'We need your email to notify you';
    }

    if(count($errorsArray)>0){
        $output['status'] = 'error';
        $output['errors'] = $errorsArray;
        echo json_encode($output, JSON_UNESCAPED_SLASHES);
    }else{
        $curl = new Curl();
        $curl->setUrl(API_URL.'newsletter/submitnewsletter');
        $curl->setReturnTransfer(true);
        $curl->setPostData('access_key',API_KEY);
        $curl->setPostData('email_address',$_POST['email_address']);
        $curl->setPostData('earlyaccess',1);
        $curl->setOutputType('AR');
        $curl->setCustomMethod('POST');
        $response = $curl->callCurl();
        if($response['status']=='success'){
            $output['status'] = 'success';
            $output['message'] = 'We have received your request, you will receive a notification when app is available.';
        }else{
            $output['status'] = 'error';
            $output['message'] = 'Sorry! try again after some time';
        }
        echo json_encode($output, JSON_UNESCAPED_SLASHES);
        die;
    }
}