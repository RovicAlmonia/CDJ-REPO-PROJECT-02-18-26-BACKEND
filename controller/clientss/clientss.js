const { select, insert, update, remove } = require("../../models/mainModel");

module.exports.selectclients = async function (req, res) {
  const data = await select({
    tableName: "tblclients",
    fields: ["*"],
  });
  res.status(200).json({ success: true, data });
};

module.exports.selectclientbyid = async function (req, res) {
  const { id } = req.query;
  const data = await select({
    tableName: "tblclients",
    fields: ["*"],
    where: ["ID = ?"],
    whereValue: [id],
  });
  res.status(200).json({ success: true, data });
};

module.exports.postclients = async function (req, res) {
  const {
    clientid,
    type,
    tradename,
    contactperson,
    registeredoffice,
    address,
    tinno,
    tinissuancedate,
    dticertificateno,
    dtiexpirationdate,
    taxclearanceno,
    taxclearanceexpiration,
    philgepscertificationno,
    efpsaccount,
    status,
  } = req.body;

  const data = await insert({
    tableName: "tblclients",
    fieldValue: {
      ClientID: clientid,
      Type: type,
      TradeName: tradename,
      ContactPerson: contactperson,
      RegisteredOffice: registeredoffice,
      Address: address,
      TINNo: tinno,
      TINIssuanceDate: tinissuancedate,
      DTICertificateNo: dticertificateno,
      DTIExpirationDate: dtiexpirationdate,
      TaxClearanceNo: taxclearanceno,
      TaxClearanceExpiration: taxclearanceexpiration,
      PhilGEPSCertificationNo: philgepscertificationno,
      EFPSAccount: efpsaccount,
      Status: status,
    },
  });
  res.status(200).json({ success: true, data });
};

module.exports.updateclients = async function (req, res) {
  const {
    id,
    clientid,
    type,
    tradename,
    contactperson,
    registeredoffice,
    address,
    tinno,
    tinissuancedate,
    dticertificateno,
    dtiexpirationdate,
    taxclearanceno,
    taxclearanceexpiration,
    philgepscertificationno,
    efpsaccount,
    status,
  } = req.body;

  const data = await update({
    tableName: "tblclients",
    fieldValue: {
      ID: id,
      ClientID: clientid,
      Type: type,
      TradeName: tradename,
      ContactPerson: contactperson,
      RegisteredOffice: registeredoffice,
      Address: address,
      TINNo: tinno,
      TINIssuanceDate: tinissuancedate,
      DTICertificateNo: dticertificateno,
      DTIExpirationDate: dtiexpirationdate,
      TaxClearanceNo: taxclearanceno,
      TaxClearanceExpiration: taxclearanceexpiration,
      PhilGEPSCertificationNo: philgepscertificationno,
      EFPSAccount: efpsaccount,
      Status: status,
    },
  });
  res.status(200).json({ success: true, data });
};

module.exports.deleteclients = async function (req, res) {
  const { id } = req.query;
  const data = await remove({
    tableName: "tblclients",
    where: ["ID = ?"],
    whereValue: [id],
  });
  res.status(200).json({ success: true, data });
};
module.exports.getclientssummary = async function (req, res) {
  const result = await select({
    tableName: "tblclients",
    fields: ["*"],
  });

  // select() returns { success: true, data: [...] } so extract .data
  const list = Array.isArray(result?.data) ? result.data : [];

  const total = list.length;
  const active = list.filter((r) => r.Status === "Active").length;
  const inactive = list.filter((r) => r.Status === "Inactive").length;
  const soleProprietor = list.filter((r) => r.Type === "Sole Proprietorship").length;
  const corporation = list.filter((r) => r.Type === "Corporation").length;
  const coop = list.filter((r) => r.Type === "COOP").length;

  res.status(200).json({
    success: true,
    data: { total, active, inactive, soleProprietor, corporation, coop },
  });
};