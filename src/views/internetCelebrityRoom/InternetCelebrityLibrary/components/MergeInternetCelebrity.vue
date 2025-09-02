<template>
  <div>
    <el-dialog
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="合并红人"
      top="5vh"
      width="45%"
    >
      <div class="info">
        <div>提示</div>
        <div>
          1.合并后系统只保留目标红人，同时将另一个红人的平台信息、签约信息、结算信息、推广合作数据、店铺信息等迁移到目标红人。
        </div>
        <div>2.红色字段表示两个红人基础信息字段的值不同。</div>
      </div>
      <div class="mg-10-20">请选择合并后保留的值</div>
      <el-table
        :data="tableData"
        :row-class-name="addclass"
        height="45vh"
        border
        fit
        stripe
        highlight-current-row
        style="width: 96%"
        class="mg20"
        header-cell-class-name="headerstyle1"
      >
        <el-table-column prop="name" label="参数名" width="120">
          <template slot-scope="scope">
            <span :class="scope.row.value1 == scope.row.value2 ? '' : 'red'">{{
              scope.row.name
            }}</span>
          </template>
        </el-table-column>
        <el-table-column label="参数1">
          <template slot-scope="scope">
            <!-- 红人1 -->
            <!-- 当值相同时，不显示单选框 -->
            <span v-if="scope.row.field_code!='nick_name'&&scope.row.value1 == scope.row.value2">
              <el-avatar
                v-if="scope.row.field_code == 'head_img' && scope.row.value1"
              >
                <img v-if="scope.row.value1" :src="scope.row.value1" />
              </el-avatar>
              <div v-else-if="scope.row.field_code == 'label_list'">
                <tag
                  v-for="v in scope.row.value1"
                  :key="v.id"
                  :style-options="{
                    'border-color': v.label_colour,
                    color: v.label_colour,
                    'background-color': '#fff'
                  }"
                >{{ v.label_name }}</tag
                >
              </div>
              <div v-else-if="scope.row.field_code == 'sex'">
                <span v-for="item in tableList" :key="item.id">
                  <span
                    v-if="
                      scope.row.id1 == item.id && scope.row.value1 == item.sex
                    "
                  >{{ item.sex_name }}</span
                  >
                </span>
              </div>
              <span v-else-if="scope.row.field_code == 'company_id'">
                <span v-for="item in tableList" :key="item.id">
                  <span
                    v-if="
                      scope.row.id1 == item.id &&
                        scope.row.value1 == item.company_id
                    "
                  >{{
                    item.company_id == 0 ? "个人" : item.company_short_name
                  }}</span
                  >
                </span>
              </span>
              <span v-else>{{ scope.row.value1 }}</span>
            </span>
            <!-- 当值不同时，显示单选框 -->
            <el-radio
              v-trim
              v-else
              v-model="scope.row.checked"
              :label="scope.row.field_code=='nick_name'?scope.row.id1:scope.row.value1"
              class=""
            >
              <el-avatar
                v-if="scope.row.field_code == 'head_img' && scope.row.value1"
              >
                <img v-if="scope.row.value1" :src="scope.row.value1" />
              </el-avatar>
              <span v-else-if="scope.row.field_code == 'label_list'">
                <tag
                  v-for="v in scope.row.value1"
                  :key="v.id"
                  :style-options="{
                    'border-color': v.label_colour,
                    color: v.label_colour,
                    'background-color': '#fff'
                  }"
                >{{ v.label_name }}</tag
                >
              </span>
              <span v-else-if="scope.row.field_code == 'sex'">
                <span v-for="item in tableList" :key="item.id">
                  <span
                    v-if="
                      scope.row.id1 == item.id && scope.row.value1 == item.sex
                    "
                  >{{ item.sex_name }}</span
                  >
                </span>
              </span>
              <span v-else-if="scope.row.field_code == 'company_id'">
                <span v-for="item in tableList" :key="item.id">
                  <span
                    v-if="
                      scope.row.id1 == item.id &&
                        scope.row.value1 == item.company_id
                    "
                  >{{
                    item.company_id == 0 ? "个人" : item.company_short_name
                  }}</span
                  >
                </span>
              </span>
              <span v-else>{{ scope.row.value1 }}</span>
            </el-radio>
          </template>
        </el-table-column>
        <el-table-column label="参数2">
          <template slot-scope="scope">
            <!-- 红人2 -->
            <span v-if="scope.row.field_code!='nick_name'&&scope.row.value1 == scope.row.value2">
              <el-avatar
                v-if="scope.row.field_code == 'head_img' && scope.row.value2"
              >
                <img v-if="scope.row.value2" :src="scope.row.value2" />
              </el-avatar>
              <div v-else-if="scope.row.field_code == 'label_list'">
                <tag
                  v-for="v in scope.row.value2"
                  :key="v.id"
                  :style-options="{
                    'border-color': v.label_colour,
                    color: v.label_colour,
                    'background-color': '#fff'
                  }"
                >{{ v.label_name }}</tag
                >
              </div>
              <div v-else-if="scope.row.field_code == 'sex'">
                <span v-for="item in tableList" :key="item.id">
                  <span
                    v-if="
                      scope.row.id2 == item.id && scope.row.value2 == item.sex
                    "
                  >{{ item.sex_name }}</span
                  >
                </span>
              </div>
              <span v-else-if="scope.row.field_code == 'company_id'">
                <span v-for="item in tableList" :key="item.id">
                  <span
                    v-if="
                      scope.row.id2 == item.id &&
                        scope.row.value2 == item.company_id
                    "
                  >{{
                    item.company_id == 0 ? "个人" : item.company_short_name
                  }}</span
                  >
                </span>
              </span>
              <span v-else-if="scope.row.field_code == 'province_name'">
                <span>
                  <span>{{
                    scope.row["province_name"] && scope.row["province_name"]
                  }}</span>
                  <span>{{
                    scope.row["city_name"] && scope.row["city_name"]
                  }}</span>
                  <span>{{
                    scope.row["district_name"] && scope.row["district_name"]
                  }}</span></span
                  >
              </span>
            <span v-else class="">{{ scope.row.value2 }}</span></span
            >
            <el-radio
              v-trim
              v-else
              v-model="scope.row.checked"
              :label="scope.row.field_code=='nick_name'?scope.row.id2:scope.row.value2"
              class=""
            >
              <el-avatar
                v-if="scope.row.field_code == 'head_img' && scope.row.value2"
              >
                <img v-if="scope.row.value2" :src="scope.row.value2" />
              </el-avatar>
              <span v-else-if="scope.row.field_code == 'label_list'">
                <tag
                  v-for="v in scope.row.value2"
                  :key="v.id"
                  :style-options="{
                    'border-color': v.label_colour,
                    color: v.label_colour,
                    'background-color': '#fff'
                  }"
                >{{ v.label_name }}</tag
                >
              </span>
              <span v-else-if="scope.row.field_code == 'sex'">
                <span v-for="item in tableList" :key="item.id">
                  <span
                    v-if="
                      scope.row.id2 == item.id && scope.row.value2 == item.sex
                    "
                  >{{ item.sex_name }}</span
                  >
                </span>
              </span>
              <span v-else-if="scope.row.field_code == 'company_id'">
                <span v-for="item in tableList" :key="item.id">
                  <span
                    v-if="
                      scope.row.id2 == item.id &&
                        scope.row.value2 == item.company_id
                    "
                  >{{
                    item.company_id == 0 ? "个人" : item.company_short_name
                  }}</span
                  >
                </span>
              </span>
              <span v-else>{{ scope.row.value2 }} </span>
            </el-radio>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button
          :loading="loading"
          type="primary"
          @click="submitSave()"
        >保存</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetCelebrityLibraryInfo,
  MergeCelebrityLibraryInfo
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
export default {
  name: 'MergeInternetCelebrity',
  props: {
    list: {
      type: Array,
      default: []
    }
  },
  data() {
    return {
      dialogFormVisible: false,
      tableData: [
        {
          name: '',
          value1: '',
          value2: '',
          checked: null
        }
      ],
      formPaper: {},
      removedId: null,
      mergeId: null,
      tableList: [],
      headerList: [
        {
          field_code: 'nick_name',
          field_name: '红人昵称'
        },
        {
          field_code: 'head_img',
          field_name: '头像'
        },
        {
          field_code: 'label_list',
          field_name: '标签'
        },
        {
          field_code: 'company_id',
          field_name: '签约公司'
        },
        {
          field_code: 'real_name',
          field_name: '真实姓名'
        },
        {
          field_code: 'age',
          field_name: '年龄'
        },
        {
          field_code: 'sex',
          field_name: '性别'
        },
        {
          field_code: 'wx',
          field_name: '微信号'
        },
        {
          field_code: 'email',
          field_name: '电子邮箱'
        },
        {
          field_code: 'phone',
          field_name: '联系电话'
        },
        {
          field_code: 'address',
          field_name: '联系地址'
        },
        {
          field_code: 'province_name',
          field_name: '省'
        },
        {
          field_code: 'province',
          field_name: '省'
        },
        {
          field_code: 'city_name',
          field_name: '市'
        },
        {
          field_code: 'city',
          field_name: '市'
        },
        {
          field_code: 'district_name',
          field_name: '区'
        },
        {
          field_code: 'district',
          field_name: '区'
        },
        {
          field_code: 'location',
          field_name: '所在地区'
        },
        {
          field_code: 'education',
          field_name: '学历'
        },
        {
          field_code: 'major',
          field_name: '专业'
        },
        {
          field_code: 'college',
          field_name: '毕业院校'
        },
        {
          field_code: 'job',
          field_name: '职业'
        }
      ],
      loading: false
    }
  },
  watch: {
    list: {
      handler(val) {
        if (val && val.length == 2) {
          this.tableList = []
          this.getList(val[0].id)
          this.getList(val[1].id)
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {},
  methods: {
    getList(id) {
      GetCelebrityLibraryInfo({ id }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          this.tableList.push(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleDiaOpen() {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.initData()
      })
    },
    initData() {
      const newData = []
      const nameKey = Object.keys(this.list[0])
      const value1 = Object.values(this.list[0])
      const value2 = Object.values(this.list[1])
      this.headerList.forEach(v1 => {
        const obj = {}
        this.$set(obj, 'name', v1['field_name'])
        this.$set(obj, 'checked', '')
        this.$set(obj, 'id1', this.list[0].id)
        this.$set(obj, 'id2', this.list[1].id)
        this.$set(obj, 'field_code', v1['field_code'])
        nameKey.forEach((item, index) => {
          if (item == v1['field_code']) {
            if (!value1[index] || value1[index].length == 0) { value1[index] = null }
            if (!value2[index] || value2[index].length == 0) { value2[index] = null }
            this.$set(obj, 'value1', value1[index])
            this.$set(obj, 'value2', value2[index])
          }
        })
        newData.push(obj)
      })
      newData.forEach(e => {
        if (e['field_code'] == 'location') {
          this.tableList.forEach(o => {
            const province_name = o.province_name ? o.province_name : ''
            const city_name = o.city_name ? o.city_name : ''
            const district_name = o.district_name ? o.district_name : ''
            if (e['id1'] == o['id']) {
              e['value1'] = province_name + city_name + district_name
              e.checked = e['value1']
            }
            if (e['id2'] == o['id']) {
              e['value2'] = province_name + city_name + district_name
            }
          })
        }
      })
      this.tableData = newData
    },
    submitSave() {
      this.tableData.forEach(item => {
        if (item.field_code == 'nick_name' && !item.checked) {
          return false
        }
        this.$set(this.formPaper, item.field_code, item.checked)
        // 合并红人id
        if (item.field_code == 'nick_name' && item.checked) {
          if (item.checked == item.id1) {
            this.removedId = item.id2
            this.mergeId = item.id1
            this.$set(this.formPaper, 'nick_name', item.value1)
          } else if (item.checked == item.id2) {
            this.removedId = item.id1
            this.mergeId = item.id2
            this.$set(this.formPaper, 'nick_name', item.value2)
          }
          this.$set(this.formPaper, 'removed_id', this.removedId)
          this.$set(this.formPaper, 'id', this.mergeId)
        }
        // 合并性别
        if (item.checked == 0 && item.field_code == 'sex') {
          this.$set(this.formPaper, item.field_code, item.checked)
        }
        // 合并年龄
        if (item.checked == 0 && item.field_code == 'age') {
          this.$set(this.formPaper, item.field_code, item.checked)
        }
        // 不需选中的数据，以选中红人id那列为主
        if (!item.checked) {
          if (this.mergeId == item.id1) { this.$set(this.formPaper, item.field_code, item.value1) }
          if (this.mergeId == item.id2) { this.$set(this.formPaper, item.field_code, item.value2) }
        }
        // 拼接省市区
        if (item.field_code == 'location') {
          this.tableList.forEach((e, i) => {
            const num = i + 1
            const v = 'value' + num
            const Id = 'id' + num
            if (item.checked == item[v]) {
              if (this.tableList[0].id == item[Id]) {
                this.$set(
                  this.formPaper,
                  'province',
                  this.tableList[0].province
                )
                this.$set(this.formPaper, 'city', this.tableList[0].city)
                this.$set(
                  this.formPaper,
                  'district',
                  this.tableList[0].district
                )
              }
              if (this.tableList[1].id == item[Id]) {
                this.$set(
                  this.formPaper,
                  'province',
                  this.tableList[1].province
                )
                this.$set(this.formPaper, 'city', this.tableList[1].city)
                this.$set(
                  this.formPaper,
                  'district',
                  this.tableList[1].district
                )
              }
            }
          })
        }
      })
      if (!this.mergeId) {
        this.$message.warning('请选择目标红人')
        return false
      }
      this.loading = true
      MergeCelebrityLibraryInfo(this.formPaper).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogFormVisible = false
          this.$emit('mergeSuccess', true)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    addclass({ row }) {
      if (
        row.field_code == 'province_name' ||
        row.field_code == 'city_name' ||
        row.field_code == 'district' ||
        row.field_code == 'district_name' ||
        row.field_code == 'city' ||
        row.field_code == 'province'
      ) {
        return 'hidden'
      } else {
        return ''
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.info {
  padding: 15px;
  background-color: #f2f2f2;
}
.mg-10-20 {
  margin: 10px 20px;
}
.mg20 {
  margin: 0 !important;
  margin-left: 20px !important;
  margin-right: 20px !important;
}
/deep/ {
  .el-dialog__body {
    padding: 10px 0;
  }
  .el-table thead tr {
    display: none;
  }
}
.red {
  color: #f66c6c;
}
/deep/.el-table__body tr.hidden > td {
  display: none;
}
/deep/ {
  .el-radio {
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  .el-radio__label {
    display: inline;
    white-space: normal;
    word-break: break-all;
  }
  .el-radio__input {
    white-space: normal;
  }
}
</style>
