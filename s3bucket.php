<?php

/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

require_once __dir__ . '/vendor/autoload.php';
use Aws\S3\S3Client;
use Aws\Exception\AwsException;

class S3bucket {
    private $bucketName = 'groupin-partners';
    private $IAM_KEY = 'AKIAXHYGFD7CPL6SKLHY';
    private $IAM_SECRET = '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';
    private $ARN_REGION = 'ap-south-1';
    //private $s3BasePath = 'https://s3.us-east-2.amazonaws.com/';
    private $s3 = NULL;
    
    public function __construct() {
        try {
            $this->s3 = S3Client::factory(array(
                'credentials' => array(
                    'key' => $this->IAM_KEY,
                    'secret' => $this->IAM_SECRET
                ),
                'version' => 'latest',
                'region' => $this->ARN_REGION
            ));
        } catch (Exception $e) {
            // We use a die, so if this fails. It stops here. Typically this is a REST call so this would
            // return a json object.
            throw new Exception("Error: " . $e->getMessage());
        }
    }

    public function getClient() {
        return $this->s3;
    }

    public function getBucketName() {
        return $this->bucketName;
    }
    
    public function getContentType($fileName){
        $mimeType = "";
        $ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        switch ($ext) {
            case 'pdf':
                $mimeType = 'application/pdf';
                break;
           case 'doc':
                $mimeType = 'application/msword';
                break;
            case 'docx':
                $mimeType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
                break;
            case 'zip':
                $mimeType = 'application/zip';
                break;
            case 'jpg':
            case 'jpeg':
            case 'jpe':
                $mimeType = 'image/jpeg';
                break;
            case 'png':
                $mimeType = 'image/png';
                break;
            case 'gif':
                $mimeType = 'image/gif';
                break;
            case 'svg':
                $mimeType = 'image/svg+xml';
                break;
            case 'ico':
                $mimeType = 'image/x-icon';
                break;
            default:
                break;
        }
        return $mimeType;
    }

    public function upload($options) {
        $this->s3->registerStreamWrapper();
        $return['status'] = NULL;
        try {
            $mimeType = $this->getContentType($options ['keyName']);
            $result = $this->s3->putObject(array(
                'Bucket' => $this->bucketName,
                'Key' => $options ['keyName'],
                'SourceFile' => $options ['file'],
                'StorageClass' => 'REDUCED_REDUNDANCY',
                'ResponseContentLanguage' => 'en-US',
                'ContentType' => $mimeType,
                'ACL'    => 'public-read'
                    ));
            $return['status'] = "Ok";
            $return['url'] = $result['ObjectURL'] . PHP_EOL;
            $return['message'] = $options ['keyName'] . " uploaded successfully";
            return $return;
        } catch (S3Exception $e) {
            $result['message'] = $e->getMessage();
            return $return;
        } catch (Exception $e) {
            $result['message'] = $e->getMessage();
            return $return;
        }
    }
}