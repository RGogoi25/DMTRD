// Run ONLY in Google Cloud Shell. Never put this in the public folder.
//   node set-role.js email@example.com JE "Officer Name"
//   node set-role.js email@example.com remove
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore } = require("firebase-admin/firestore");

const ROLES = ["owner", "JE", "AE", "AEE", "SA", "EE"];

async function main() {
  const [email, role, name] = process.argv.slice(2);
  if (!email || (role !== "remove" && (!ROLES.includes(role) || !name))) {
    throw new Error('Use: node set-role.js EMAIL ' + ROLES.join("|") + ' "Officer Name"   or   EMAIL remove');
  }
  initializeApp({ projectId: process.env.GOOGLE_CLOUD_PROJECT });
  const auth = getAuth();
  const user = await auth.getUserByEmail(email);
  const entry = getFirestore().collection("directory").doc(user.uid);
  const isOwner = user.customClaims?.role === "owner";
  if (isOwner && role !== "owner") throw new Error("The Owner account cannot be changed with this script.");

  if (role === "remove") {
    await auth.updateUser(user.uid, { disabled: true });
    await auth.setCustomUserClaims(user.uid, null);
    await auth.revokeRefreshTokens(user.uid);
    await entry.delete();
    console.log("Deactivated:", email);
    return;
  }
  await auth.updateUser(user.uid, { disabled: false, displayName: name });
  await auth.setCustomUserClaims(user.uid, { role, officer: name, owner: role === "owner" });
  await entry.set({ name, role });
  console.log("Saved:", email, role, name);
}
main().catch((e) => { console.error("Failed:", e.message); process.exit(1); });
