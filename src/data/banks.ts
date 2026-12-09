// First four letters of an IFSC. Add a bank here and getBankFromIFSC and
// parseIFSC both pick it up.
export const BANKS: Readonly<Record<string, string>> = {
  BARB: "Bank of Baroda",
  BKID: "Bank of India",
  CBIN: "Central Bank of India",
  CNRB: "Canara Bank",
  FDRL: "Federal Bank",
  HDFC: "HDFC Bank",
  ICIC: "ICICI Bank",
  IDFB: "IDFC First Bank",
  IDIB: "Indian Bank",
  INDB: "IndusInd Bank",
  IOBA: "Indian Overseas Bank",
  KKBK: "Kotak Mahindra Bank",
  MAHB: "Bank of Maharashtra",
  PSIB: "Punjab & Sind Bank",
  PUNB: "Punjab National Bank",
  SBIN: "State Bank of India",
  UBIN: "Union Bank of India",
  UCBA: "UCO Bank",
  UTIB: "Axis Bank",
  YESB: "Yes Bank",
};
