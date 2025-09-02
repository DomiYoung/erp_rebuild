<template>
  <div id="ContactInfo" class="ContactInfo">
    <el-button v-if="showOperate" class="filter-item" icon="el-icon-plus" type="primary" @click="add()">新增收货信息</el-button>
    <el-table
      :data="tableData"
      :row-style="rowStyle"
      :row-class-name="rowClassStyle"
      style="width: 100%"
      class="tableRowClassNameWarehouse"
      header-cell-class-name="headerstyle"
      border
    >
      <el-table-column v-if="showOperate" label="操作" width="120">
        <template slot-scope="scope">
          <el-button type="text" size="large" icon="el-icon-edit-outline" @click="edit(scope.row, scope)"/>
          <el-button type="text" size="large" icon="el-icon-delete" @click.native.prevent="del(scope.$index, scope.row)"/>
        </template>
      </el-table-column>
      <el-table-column label="收货人姓名" prop="receiver_name" align="center" width="200px">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.receiver_name }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('receiver_name')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.receiver_name }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.receiver_name }}</div>
          <div v-if="scope.row.operation_type === 'unchanged'">{{ scope.row.receiver_name }}</div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.receiver_name }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.receiver_name }}</div>
        </template>
      </el-table-column>
      <el-table-column label="手机号码" prop="receiver_phone" align="center" width="200px">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.receiver_phone }}</div>
          <div v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('receiver_phone')" style="background: #b4fdfd; height: 40px; line-height: 40px">
            {{ scope.row.receiver_phone }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.receiver_phone }}</div>
          <div v-if="scope.row.operation_type === 'unchanged' && scope.row.receiver_phone_isblack === 0">{{ scope.row.receiver_phone }}</div>
          <div
            v-if="scope.row.operation_type === 'unchanged' && scope.row.receiver_phone_isblack === 1 && showOperate === false"
            style="background: #ff8888; height: 40px; line-height: 40px"
          >
            {{ scope.row.receiver_phone }}
          </div>
          <div v-if="scope.row.operation_type === 'unchanged' && scope.row.receiver_phone_isblack === 1 && showOperate === true">
            {{ scope.row.receiver_phone }}
          </div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.receiver_phone }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.receiver_phone }}</div>
        </template>
      </el-table-column>
      <el-table-column label="收货地址" prop="receiver_address_splicing" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.operation_type === 'delete'" style="text-decoration: line-through">{{ scope.row.receiver_address_splicing }}</div>
          <div
            v-if="scope.row.operation_type === 'update' && scope.row.change_list.includes('receiver_address_splicing')"
            style="background: #b4fdfd; height: 40px; line-height: 40px"
          >
            {{ scope.row.receiver_address_splicing }}
          </div>
          <div v-else-if="scope.row.operation_type === 'update'">{{ scope.row.receiver_address_splicing }}</div>
          <div v-if="scope.row.operation_type === 'unchanged' && scope.row.receiver_address_splicing_isblack === 0">{{ scope.row.receiver_address_splicing }}</div>
          <div
            v-if="scope.row.operation_type === 'unchanged' && scope.row.receiver_address_splicing_isblack === 1 && showOperate === false"
            style="background: #ff8888; height: 40px; line-height: 40px"
          >
            {{ scope.row.receiver_address_splicing }}
          </div>
          <div v-if="scope.row.operation_type === 'unchanged' && scope.row.receiver_address_splicing_isblack === 1 && showOperate === true">
            {{ scope.row.receiver_address_splicing }}
          </div>
          <div v-if="scope.row.operation_type === 'insert'">{{ scope.row.receiver_address_splicing }}</div>
          <div v-if="scope.row.operation_type === undefined">{{ scope.row.receiver_address_splicing }}</div>
        </template>
      </el-table-column>
      <!-- <el-table-column label="省" prop="receiver_province_id" align="center"  />
      <el-table-column label="市" prop="receiver_city_id" align="center" />
      <el-table-column label="区/县" prop="receiver_district_id" align="center" />
      <el-table-column label="详细地址" prop="receiver_address" align="center" /> -->
    </el-table>

    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="收货信息" width="35%">
      <el-form ref="form" :model="form" :rules="rules">
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="收货人姓名" label-width="35%" prop="receiver_name">
              <el-input v-trim v-model="form.receiver_name" autocomplete="off" style="width: 200px" />
            </el-form-item>
            <el-form-item label="手机号码" label-width="35%" prop="receiver_phone">
              <el-input v-trim v-model="form.receiver_phone" autocomplete="off" style="width: 200px" />
            </el-form-item>

            <el-form-item label="省" prop="receiver_province_id" label-width="35%">
              <el-select v-trim v-model="form.receiver_province_id" placeholder="请选择省" style="width: 200px" @change="changeProvince()">
                <el-option v-for="item in provinceList" :key="item.region_id" :label="item.region_name" :value="item.region_id"/>
              </el-select>
            </el-form-item>

            <el-form-item label="市" prop="receiver_city_id" label-width="35%">
              <el-select v-trim v-model="form.receiver_city_id" placeholder="请选择市" style="width: 200px" @change="changeCity()">
                <el-option v-for="item in cityList" :key="item.region_id" :label="item.region_name" :value="item.region_id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="区/县" prop="receiver_district_id" label-width="35%">
              <el-select v-trim v-model="form.receiver_district_id" placeholder="请选择区/县" style="width: 200px">
                <el-option v-for="item in countyList" :key="item.region_id" :label="item.region_name" :value="item.region_id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="详细地址" label-width="35%" prop="receiver_address">
              <el-input v-trim v-model="form.receiver_address" autocomplete="off" style="width: 200px" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="" prop="identification_address" label-width="30px">
              <span>智能地址识别</span>
              <el-input
                :rows="10"
                v-trim v-model="form.identification_address"
                type="textarea"
                placeholder="粘贴如“张三，13812345678，上海市浦东新区盛夏路500号”的信息，可智能识别姓名、电话、地址。"
              />
            </el-form-item>
            <div style="width: 100%; height: 29px; text-align: right">
              <el-button v-waves type="success" round icon="el-icon-data-analysis" @click="handleReceiverBlur">智能识别填写</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="cancle">取 消</el-button>
        <el-button type="primary" @click="submit('form')">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { deepClone } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import { GetRegionList } from '@/api/common'

export default {
  name: 'ReceivAddress',
  components: {
    // 组件的引用
  },
  directives: { waves },
  props: {
    // 父辈向子辈传参
    showOperate: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      rowStyle: { height: '40px' },
      tableData: [],
      visible: false,
      form: {
        receiver_name: ''
      },
      provinceList: [], // 省
      cityList: [], // 市
      countyList: [], // 县
      list1: [],
      list2: [],
      province_name: '',
      city_name: '',
      editFlag: 0,
      county_name: '',
      showfalse: false,
      rowIndex: 0,
      sexArr: [
        { value: 1, label: '男' },
        { value: 2, label: '女' }
      ],
      rules: {
        receiver_name: [{ required: true, message: '收货人姓名不能为空', trigger: 'blur' }],
        receiver_phone: [
          { required: true, message: '手机号码不能为空', trigger: 'blur' },
          {
            min: 0,
            max: 13,
            message: '最多不能超过13个字符',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9\+\-\(\)\#\s]+$/g,
            message: '请输入正确的号码',
            trigger: 'blur'
          }
        ],
        receiver_province_id: [{ required: true, message: '省份不能为空', trigger: 'blur' }],
        receiver_city_id: [{ required: true, message: '城市不能为空', trigger: 'blur' }],
        receiver_district_id: [{ required: true, message: '区县不能为空', trigger: 'blur' }],
        receiver_address: [{ required: true, message: '详细地址不能为空', trigger: 'blur' }]
      }
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    // 点击新增
    add() {
      this.editFlag = 0
      this.visible = true
    },
    edit(row, $val) {
      this.form = deepClone(row)
      this.rowIndex = $val.$index
      this.editFlag = 1
      this.visible = true
      // this.form = row
      // this.form.receiver_province_id = row.receiver_province_id
      // 拿到省份调用城市的接口
      this.getProvinceCity()
      // this.form.receiver_city_id = row.receiver_city_id
      // 拿到城市调用区/县的接口
      this.getCityCountry()
      // this.form.receiver_district_id = row.receiver_district_id

      // 其他回填数据项
      // this.form.receiver_name = row.receiver_name
      // this.form.receiver_phone = row.receiver_phone
      // this.form.receiver_address = row.receiver_address
    },
    // 删除表格数据
    del(index, row) {
      this.$confirm('确定删除吗, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.tableData.splice(index, 1)
      })
    },
    // 提交添加信息
    submit(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          // 循环拿到省份名字
          this.provinceList.forEach(item => {
            if (item.region_id === this.form.receiver_province_id) {
              this.province_name = item.region_name
            }
          })
          // 循环拿到市区名字、
          this.cityList.forEach(item => {
            if (item.region_id === this.form.receiver_city_id) {
              this.city_name = item.region_name
            }
          })
          // 循环拿到区/县名字
          this.countyList.forEach(item => {
            if (item.region_id === this.form.receiver_district_id) {
              this.county_name = item.region_name
            }
          })
          const addressObject = {
            id: '',
            receiver_name: this.form.receiver_name,
            receiver_phone: this.form.receiver_phone,
            receiver_address_splicing: this.province_name + this.city_name + this.county_name + this.form.receiver_address,
            receiver_province_id: this.form.receiver_province_id,
            receiver_city_id: this.form.receiver_city_id,
            receiver_district_id: this.form.receiver_district_id,
            receiver_address: this.form.receiver_address
          }
          if (this.editFlag === 0) {
            this.tableData.push(addressObject)
          } else {
            // 修改
            const $rowVal = this.tableData[this.rowIndex]
            this.tableData[this.rowIndex].receiver_name = this.form.receiver_name
            this.tableData[this.rowIndex].receiver_phone = this.form.receiver_phone
            this.tableData[this.rowIndex].receiver_address_splicing = this.province_name + this.city_name + this.county_name + this.form.receiver_address
            this.tableData[this.rowIndex].receiver_province_id = this.form.receiver_province_id
            this.tableData[this.rowIndex].receiver_city_id = this.form.receiver_city_id
            this.tableData[this.rowIndex].receiver_district_id = this.form.receiver_district_id
            this.$set(this.tableData, this.rowIndex, $rowVal)
          }

          this.form = {}
          this.visible = false
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 取消
    cancle() {
      this.visible = false
      this.form = {}
    },
    /**
     * @description: 初始化数据
     * @param {type}
     * @return:
     */
    async getInfo() {
      await this.getProvince()
    },
    /**
     * @description: 查询省
     * @param {type}
     * @return:
     */
    getProvince() {
      GetRegionList({ parent_id: '1' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 选择省
     * @param {type}
     * @return:
     */
    changeProvince() {
      this.getProvinceCity()
    },

    getProvinceCity() {
      this.form.receiver_city = ''
      this.form.receiver_district = ''
      if (!this.form.receiver_province_id) return
      // this.provinceList.forEach(item => {
      //   if (this.form.province_name === item.region_name) {
      //     this.form.province_id = item.region_id
      //   }
      // })

      GetRegionList({ parent_id: this.form.receiver_province_id }).then(response => {
        if (response.data.res_status_code === '0') {
          this.cityList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 选择市
     * @param {type}
     * @return:
     */
    changeCity() {
      this.getCityCountry()
    },
    /**
     * @description: 获取市 区县相关
     * @param {*}
     * @return {*}
     */
    getCityCountry() {
      this.form.receiver_district = ''
      if (!this.form.receiver_city_id) return
      // this.cityList.forEach(item => {
      //   if (this.form.city_name === item.region_name) {
      //     this.form.city_id = item.region_id
      //   }
      // })

      GetRegionList({ parent_id: this.form.receiver_city_id }).then(response => {
        if (response.data.res_status_code === '0') {
          this.countyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 改变表格的颜色
    rowClassStyle({ row, rowIndex }) {
      if (row.operation_type === 'insert' || row.operation_type === 'delete') {
        return 'active-row'
      }
    },
    // 自动解析按钮
    async handleReceiverBlur() {
      const content = this.smartParse(this.form.identification_address)
      let province = content.province
      switch (province) {
        case '上海市':
          province = '上海'
          break
        case '北京市':
          province = '北京'
          break
        case '天津市':
          province = '天津'
          break
        case '重庆市':
          province = '重庆'
          break
        default:
          break
      }
      if (!province) {
        return
      }
      const province_id = this.provinceList.filter(item => item.region_name === province)[0].region_id
      // 获取市
      let city_id = null
      await GetRegionList({ parent_id: province_id }).then(response => {
        if (response.data.res_status_code === '0') {
          this.cityList = response.data.res_content
          const city = content.city
          city_id = city ? this.cityList.filter(item => item.region_name === city)[0].region_id : this.cityList[0].region_id
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      await GetRegionList({ parent_id: city_id }).then(response => {
        if (response.data.res_status_code === '0') {
          this.countyList = response.data.res_content
          const county = content.county
          const county_id = county ? this.countyList.filter(item => item.region_name === county)[0].region_id : this.countyList[0].region_id
          this.$set(this.form, 'receiver_name', content.name)
          this.$set(this.form, 'receiver_phone', content.phone)
          this.$set(this.form, 'receiver_province_id', province_id)
          this.$set(this.form, 'receiver_city_id', city_id)
          this.$set(this.form, 'receiver_district_id', county_id)
          this.$set(this.form, 'receiver_address', content.address)
          // this.$set(this.form, 'receiver_zip', content.zipCode)
          // this.$refs['editAdressRuleForm'].clearValidate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/ .tableRowClassNameWarehouse .active-row {
  background: #b4fdfd;
}
</style>
