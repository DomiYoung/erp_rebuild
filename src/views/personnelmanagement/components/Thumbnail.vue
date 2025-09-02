<template>
  <div class="thumbnail-wrapper">
    <table cellspacing="0" cellpadding="0" class="el-calendar-table">
      <thead>
        <th v-for="(week,index) in weekList" :key="index">
          <font>{{week}}</font>
        </th>
      </thead>
      <tbody>
        <tr v-for="(list,index) in lists" :key="index">
          <td v-for="(item,index) in list" :key="index">
            <div
              style="line-height:none"
              :class="[
                  {addcolor: item.type === '1'},
                  {minuscolor: item.type === '2'},
                  {colorbbb: (item.week === '6' || item.week === '0') && !item.type},
                  {color444: (item.week !== '6' || item.week !== '0') && !item.type}
                ]"
            >
              <span>
                <font style="vertical-align: inherit;">{{item.date.substring(8, 10)}}</font>
                <span v-if="item.type === '2'" class="status">班</span>
                <span v-if="item.type === '1'" class="status">休</span>
              </span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      lists: [],
      weekList: [
        "一",
        "二",
        "三",
        "四",
        "五",
        "六",
        "日"
      ],
    };
  },
  props: {
    dayList: {
      type: Array
    }
  },
  created() {
    let arr = [];
    if (this.dayList[0].week > 0) {
      var forlen = this.dayList[0].week - 1;
    } else {
      var forlen = 6;
    }
    var simple = {
      date: ""
    };
    for (let i = 0; i < forlen; i++) {
      this.dayList.unshift(simple);
    }
    for (let i = 0; i < this.dayList.length; i += 7) {
      arr.push(this.dayList.slice(i, i + 7));
    }
    this.lists = arr;
  }
};
</script>

<style lang="scss" scoped>
.thumbnail-wrapper{
  height: auto;
}
.thumbnail-wrapper:hover{
  background: #edf4f5;
}
</style>

