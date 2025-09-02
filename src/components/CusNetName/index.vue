<template>
  <div class="cusnetName">
    <el-select v-trim v-model="nc_id" :remote-method="remoteMethodNoList" :loading="loadingNoList" class="cusnetNo" style="width:88%" filterable remote reserve-keyword placeholder="请选择客户网名" @change="handleChangeNoList">
      <el-option
        v-for="item in cusnetNameList"
        :key="item.seller_id"
        :label="item.seller_nickname"
        :value="item.seller_id"/>
    </el-select>
    <el-button style="padding: 6px 6px;" icon="el-icon-more" @click="handleChangeMore"/>
    <!-- 选择客户 -->
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="选择客户" width="1250px">
      <div class="filter-container chooseMain">
        <el-input v-trim v-model="listQuery.nick_name" placeholder="请搜索客户网名" clearable filterable style="width: 250px;vertical-align: top" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">查询</el-button>
        <!-- PJ20211118003 要求隐藏 -->
        <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreated">创建客户</el-button>  -->
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="3"
        :data="list"
        :height="400"
        class="cusNameList"
        border
        stripe
        highlight-current-row
        fit
        style="width: 100%;"
        header-cell-class-name="headerstyle"
        @row-click="handleRowClick">
        <el-table-column type="index" label="序号" width="50"/>
        <el-table-column label="客户网名" prop="seller_nickname" width="120" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.seller_nickname }}</span>
          </template>
        </el-table-column>
        <el-table-column label="主体名称" prop="company_name" width="120" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.company_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="收货人" prop="receiver_name" width="100" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="联系电话" prop="receiver_mobile" width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_mobile }}</span>
          </template>
        </el-table-column>
        <el-table-column label="省份" prop="receiver_province" width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_province }}</span>
          </template>
        </el-table-column>
        <el-table-column label="城市" prop="receiver_city" width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_city }}</span>
          </template>
        </el-table-column>
        <el-table-column label="区县" prop="receiver_district" width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_district }}</span>
          </template>
        </el-table-column>
        <el-table-column label="详细地址" prop="receiver_address" min-width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_address }}</span>
          </template>
        </el-table-column>
        <el-table-column label="邮编" prop="receiver_zip" width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_zip }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </el-dialog>
    <!-- 创建客户 -->
    <el-dialog v-if="dialogVisibleCreate" :visible.sync="dialogVisibleCreate" :append-to-body="true" :close-on-click-modal="false" title="创建客户" width="800px">
      <el-form ref="editAdressRuleForm" :model="editAdressFormdata" :rules="editAdressRules" label-width="100px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="客户主体" prop="company_code">
              <ChooseMain :nc-id.sync="editAdressFormdata.company_id" :nc-name.sync="editAdressFormdata.company_name" :nc-code.sync="editAdressFormdata.company_code" />
            </el-form-item>
            <el-form-item label="客户网名" prop="seller_nick_name">
              <el-input v-trim v-model="editAdressFormdata.seller_nick_name" placeholder="请输入客户网名" clearable />
            </el-form-item>
            <el-form-item label="收件人" prop="receive_person">
              <el-input v-trim v-model="editAdressFormdata.receive_person" placeholder="请输入收件人" clearable />
            </el-form-item>
            <el-form-item label="联系电话" prop="phone_number">
              <el-input v-trim v-model="editAdressFormdata.phone_number" placeholder="请输入联系电话" clearable />
            </el-form-item>
            <el-form-item label="省" prop="province_id">
              <el-select v-trim v-model="editAdressFormdata.province_id" placeholder="请选择省" style="width: 100%" @change="changeProvince">
                <el-option v-for="item in provinceList" :key="item.region_id" :label="item.region_name" :value="item.region_id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="市" prop="city_id">
              <el-select v-trim v-model="editAdressFormdata.city_id" placeholder="请选择市" style="width: 100%" @change="changeCity">
                <el-option v-for="item in cityList" :key="item.region_id" :label="item.region_name" :value="item.region_id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="区/县" prop="county_id">
              <el-select v-trim v-model="editAdressFormdata.county_id" placeholder="请选择区/县" style="width: 100%">
                <el-option v-for="item in countyList" :key="item.region_id" :label="item.region_name" :value="item.region_id"/>
              </el-select>
            </el-form-item>
            <el-form-item label="详情地址" prop="detail_address">
              <el-input v-trim v-model="editAdressFormdata.detail_address" placeholder="请输入收件人详情地址" clearable />
            </el-form-item>
            <el-form-item label="设置默认地址" prop="is_default_address">
              <el-switch v-trim v-model="editAdressFormdata.is_default_address" :active-value="1" :inactive-value="0" active-color="#13ce66" inactive-color="#b9b8b8"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="" prop="identification_address" label-width="30px">
              <span>智能地址识别</span>
              <el-input :rows="10" v-trim v-model="editAdressFormdata.identification_address" type="textarea" placeholder="粘贴如“张三，13812345678，上海市浦东新区盛夏路500号”的信息，可智能识别姓名、电话、地址。"/>
            </el-form-item>
            <div style="width: 100%; height: 29px;text-align: right;">
              <el-button v-waves type="success" round icon="el-icon-data-analysis" @click="handleReceiverBlur">智能识别填写</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleCreate = false">取消</el-button>
        <el-button type="primary" @click="submitEditAdress">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetSellerAddressFillTable, // 客户列表
  SaveSellerAddressInfo, // 客户保存
  CheckSellerName, // 客户校验
  GetActivityObjectList // 客户网名远程搜索
} from '@/api/distribution'
import { GetRegionListByName, GetRegionList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import ChooseMain from '@/components/ChooseMain'
export default {
  name: 'CusNetName',
  directives: { waves },
  components: { Pagination, ChooseMain },
  props: {
    ncId: {
      type: [String, Number]
    },
    ncName: {
      type: String
    }
  },
  data() {
    var checkName = (rule, value, callback) => {
      if (!value) {
        return callback(new Error('客户网名不能为空'))
      }
      CheckSellerName({
        nick_name: value
      }).then(res => {
        if (res.data.res_status_code == 0) {
          if (res.data.res_content == 1) {
            callback(new Error('当前客户网名已被使用，请更换'))
          } else {
            callback()
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
    return {
      nc_id: this.ncId,
      nc_name: this.ncName,
      cusnetNameList: [], // 客户网名list
      loadingNoList: false, // 客户网名的loading
      dialogVisible: false, // 选择客户
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      list: [],
      listLoading: false,
      total: 0,
      dialogVisibleCreate: false,
      editAdressFormdata: {
        id: null,
        seller_id: null,
        company_code: '', // 客户主体编码

        company_name: '', // 客户主体名称
        seller_nick_name: '', // 客户网名
        receive_person: '', // 收件人
        phone_number: '', // 联系电话
        detail_address: '', // 详情地址
        zip_code: '', // 邮编
        is_default_address: 1, // 设置默认
        province_id: '', // 省
        city_id: '', // 市
        county_id: '', // 区
        identification_address: '' // 智能填写
      }, //
      editAdressRules: {
        seller_nick_name: [
          { required: true, message: '请输入客户网名', trigger: 'blur' },
          { validator: checkName, trigger: 'blur' }
        ],
        company_code: [
          { required: true, message: '请选择客户主体', trigger: 'change' }
        ],
        province_id: [
          { required: true, message: '请选择省', trigger: 'change' }
        ],
        city_id: [
          { required: true, message: '请选择市', trigger: 'change' }
        ],
        county_id: [
          { required: true, message: '请选择区/县', trigger: 'change' }
        ],
        receive_person: [
          { required: true, message: '请输入收件人', trigger: 'blur' }
        ],
        detail_address: [
          { required: true, message: '请输入详情地址', trigger: 'blur' }
        ]
      },
      provinceList: [], // 省
      cityList: [], // 市
      countyList: [] // 县
    }
  },
  watch: {
    ncId(newVal, oldVal) {
      this.nc_id = newVal
      this.cusnetNameList = []
      if (this.ncId && this.ncName) { this.cusnetNameList.push({ seller_id: this.ncId, seller_nickname: this.ncName }) }
    },
    ncName(newVal, oldVal) {
      this.nc_name = newVal
      this.cusnetNameList = []
      if (this.ncId && this.ncName) { this.cusnetNameList.push({ seller_id: this.ncId, seller_nickname: this.ncName }) }
    },
    nc_id(newVal, oldVal) {
      this.$emit('update:ncId', newVal)
    },
    nc_name(newVal, oldVal) {
      this.$emit('update:ncName', newVal)
    }
  },
  created() {
    this.getList()
    if (this.ncName) {
      this.getInfo()
    }
    if (this.ncId) {
      this.nc_id = this.ncId
    }
    if (this.ncName) {
      this.nc_name = this.ncName
    }
    GetRegionList({ parent_id: '1' }).then(response => {
      if (response.data.res_status_code == 0) {
        this.provinceList = response.data.res_content
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    })
  },
  methods: {
    // 查询
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      GetSellerAddressFillTable(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 根据名称回显查询
    getInfo() {
      GetSellerAddressFillTable({
        nick_name: this.ncName,
        page_size: 20,
        page_no: 1
      }).then(res => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content.data_list[0]
          this.cusnetNameList = []
          this.cusnetNameList.push({ seller_id: data.seller_id, seller_nickname: data.seller_nickname })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_content
          })
        }
      })
    },
    // 创建客户
    handleCreated() {
      this.dialogVisibleCreate = true
      this.$set(this.editAdressFormdata, 'identification_address', '')
      this.$nextTick(() => {
        this.$refs['editAdressRuleForm'].resetFields()
      })
    },
    // 自动解析按钮
    async handleReceiverBlur() {
      const content = this.smartParse(this.editAdressFormdata.identification_address)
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
      GetRegionList({ parent_id: province_id }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.cityList = response.data.res_content
            const city = content.city
            const city_id = city ? this.cityList.filter(item => item.region_name === city)[0].region_id : this.cityList[0].region_id
            GetRegionList({ parent_id: city_id }).then(
              response => {
                if (response.data.res_status_code == 0) {
                  this.countyList = response.data.res_content
                  const county = content.county
                  const county_id = county ? this.countyList.filter(item => item.region_name === county)[0].region_id : this.countyList[0].region_id
                  this.$set(this.editAdressFormdata, 'receive_person', content.name)
                  this.$set(this.editAdressFormdata, 'phone_number', content.phone)
                  this.$set(this.editAdressFormdata, 'province_id', province_id)
                  this.$set(this.editAdressFormdata, 'city_id', city_id)
                  this.$set(this.editAdressFormdata, 'county_id', county_id)
                  this.$set(this.editAdressFormdata, 'detail_address', content.address)
                  this.$set(this.editAdressFormdata, 'receiver_zip', content.zipCode)
                  this.$refs['editAdressRuleForm'].clearValidate()
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              }
            )
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      // let content = this.smartParse(this.editAdressFormdata.identification_address);
      // this.$set(this.editAdressFormdata, 'seller_nick_name', content.name); // 名称
      // this.$set(this.editAdressFormdata, 'phone_number', content.phone); // 电话
      // this.$set(this.editAdressFormdata, 'detail_address', content.address); // 地址
      // this.$set(this.editAdressFormdata, 'zip_code', content.zipCode); // 邮编
      // //!获取省份
      // this.$set(this.editAdressFormdata, 'province_id', '');
      // this.provinceList.forEach(item => {
      //     if(item.region_name == content.province){
      //         this.$set(this.editAdressFormdata, 'province_id', item.region_id); // 省份
      //     }
      // })
      // // 获取市
      // await this.changeProvinceByName(content.province,content.city);
      // // this.$set(this.editAdressFormdata, 'city_id', content.city); // 城市
      // // 获取县
      // await this.changeCityByName(content.city,content.county);
      // // this.$set(this.editAdressFormdata, 'county_id', content.county); // 区域
    },

    // 选择省
    changeProvince() {
      this.editAdressFormdata.city_id = ''
      this.editAdressFormdata.county_id = ''
      if (!this.editAdressFormdata.province_id) return
      GetRegionList({ parent_id: this.editAdressFormdata.province_id }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.cityList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 选择市
    changeCity() {
      this.editAdressFormdata.county_id = ''
      if (!this.editAdressFormdata.city_id) return
      GetRegionList({ parent_id: this.editAdressFormdata.city_id }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.countyList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    //! 智能解析根据省市区名称获取name
    async changeProvinceByName(provinceName, cityName) {
      this.editAdressFormdata.city_id = ''
      this.editAdressFormdata.county_id = ''
      if (!this.editAdressFormdata.province_id) return
      await GetRegionListByName({ parent_name: provinceName }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.cityList = response.data.res_content
            this.cityList.forEach(item => {
              if (item.region_name == cityName) {
                this.$set(this.editAdressFormdata, 'city_id', item.region_id)
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 选择市
    async changeCityByName(cityName, county_name) {
      this.editAdressFormdata.county_id = ''
      if (!this.editAdressFormdata.city_id) return
      await GetRegionListByName({ parent_name: cityName }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.countyList = response.data.res_content
            this.countyList.forEach(item => {
              if (item.region_name == county_name) {
                this.$set(this.editAdressFormdata, 'county_id', item.region_id)
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 点击更多按钮,进行选择
    handleChangeMore() {
      this.dialogVisible = true
    },
    // 行点击事件
    handleRowClick(row, column, event) {
      this.nc_id = row.seller_id
      this.nc_name = row.seller_nickname
      this.dialogVisible = false
      this.$emit('handleBackMain', { company_code: row.company_code, company_name: row.company_name, receiver_address: row }) // 客户主体的返还
    },
    // 选择
    handleChangeNoList() {
      // 根据id获取name
      this.cusnetNameList.forEach(item => {
        if (item.seller_id === this.nc_id) {
          this.nc_name = item.seller_nickname
          this.$emit('handleBackMain', { company_code: item.company_code, company_name: item.company_name, receiver_address: item }) // 客户主体的返还
        }
      })
    },
    //! 查询
    remoteMethodNoList(query) {
      if (query !== '') {
        // 处理存在得单号
        this.loadingNoList = true
        //                 GetActivityObjectList({
        //     keyword:query,  // 采购单过滤
        //     pagesize:20
        // }).
        GetSellerAddressFillTable({
          nick_name: query,
          page_size: 20,
          page_no: 1
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.loadingNoList = false
            const arr = res.data.res_content.data_list
            this.cusnetNameList = arr
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 点击确认按钮
    submitEditAdress() {
      this.$refs['editAdressRuleForm'].validate((valid) => {
        if (valid) {
          SaveSellerAddressInfo(this.editAdressFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              // 添加成功
              this.$message({
                type: 'success',
                message: '添加成功！'
              })
              // 处理
              const data = res.data.res_content[0]
              this.nc_id = data.seller_id
              this.nc_name = data.seller_nickname
              this.cusnetNameList.push({ seller_id: this.nc_id, seller_nickname: this.nc_name })
              this.$emit('handleBackMain', { company_code: data.company_code, company_name: data.company_name, receiver_address: data }) // 客户主体的返还
              this.dialogVisibleCreate = false
              this.dialogVisible = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>

/deep/ .el-input__inner {
    padding: 8px;
}
</style>
