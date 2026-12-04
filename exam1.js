function countMembers(memberArray) {
  if (!Array.isArray(memberArray)) {
    return 0;
  } else {
    return memberArray.length;
  }
}

const members = ["ann", "bob", "charlie"];
console.log(countMembers(members));
