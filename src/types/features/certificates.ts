export interface Certificate {
    title: string;
    date: string;
    url: string;
    fileId?: string;
}

export interface CertificateGroup {
    folders: string;
    certificateLists: Certificate[];
}

export interface CertificateData {
    certificates: CertificateGroup[];
}
