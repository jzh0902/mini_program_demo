// index.js
Page({
  data:{
    wording:"world"
  },
  onChange(){
    let newWord = this.data.wording === "world" ? "miniprogram" : "world"
    this.setData({
      wording: newWord
    })
  }
})