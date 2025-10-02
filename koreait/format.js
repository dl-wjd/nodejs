const makeresponseGetOK = (data) => {
  return { status: "ok", code: 200, data };
};
const makeresponsePostOK = (msg) => {
  return { status: "ok", code: 200, msg };
};

const makeresponseError = (msg) => {
  return { status: "error", code: 200, error: { msg } };
};

module.exports = { makeresponseError, makeresponseGetOK, makeresponsePostOK };
