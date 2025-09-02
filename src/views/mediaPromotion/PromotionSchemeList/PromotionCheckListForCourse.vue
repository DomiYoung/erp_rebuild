<template>
  <div class="w100">
    <div class="allmeadia">
      <div class="allmeadiafilter whitebg filter-container">
        <el-select v-trim v-model="listQuery.product_id_list" multiple clearable filterable placeholder="商品" style="width: 180px;" class="filter-item">
          <el-option v-for="item in productList" :key="item.product_id" :label="item.goods_name" :value="item.product_id"/>
        </el-select>
        <!-- 验收状态 -1：待我验收，10未验收，20验收中，30验收完成 @change="handleFilter"-->
        <el-select v-trim v-model="listQuery.check_status" clearable filterable placeholder="验收状态" style="width: 150px;" class="filter-item">
          <el-option v-for="item in acceptanceList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <!-- 推广状态 30：待确认，35：执行中，80：完成,70：合作已取消-->
        <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="推广状态" style="width: 150px;" class="filter-item">
          <el-option v-for="item in statusList" :key="item.key" :label="item.value" :value="item.key"/>
        </el-select>
        <el-select v-trim v-model="listQuery.cele_plateform_code" clearable filterable placeholder="平台" style="width: 150px;" class="filter-item">
          <el-option v-for="item in platformList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="listQuery.cele_work_type" clearable filterable placeholder="形式" style="width: 150px;" class="filter-item">
          <el-option v-for="item in worktypeList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-date-picker v-trim :clearable="true" v-model="listQuery.promote_time" type="month" placeholder="推广时间" value-format="yyyy-MM" class="filter-item" style="width:150px;"/>
        <el-select v-trim v-model="listQuery.type" style="width: 110px;" class="filter-item" @change="handleChangeFilter">
          <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-input v-trim v-if="listQuery.type === 1" v-model="listQuery.celeb_nickname" placeholder="请输入红人昵称" clearable style="width: 150px;margin-left:-5px;" class="filter-item" />
        <el-input v-trim v-if="listQuery.type === 2" v-model="listQuery.create_user" placeholder="请输入创建人" clearable style="width: 150px;margin-left:-5px;" class="filter-item" />
        <el-input v-trim v-if="listQuery.type === 3" v-model="listQuery.contract_no" placeholder="请输入合同编号" clearable style="width: 150px;margin-left:-5px;" class="filter-item" />
        <el-input v-trim v-if="listQuery.type === 4" v-model="listQuery.work_no" placeholder="请输入推广号" clearable style="width: 150px;margin-left:-5px;" class="filter-item" />
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>

      </div>
      <el-row>
        <el-col :span="24">
          <el-table
            v-loading="listLoading"
            ref="table"
            :header-cell-style="{background:'#f2f2f2'}"
            :cell-class-name="changeCellClass"
            :row-class-name="changeRowClass"
            :span-method="arraySpanMethod"
            :key="0"
            :data="list"
            height="70vh"
            class="tableS w100"
            border
            fit
            style="width:100%;">
            <!-- 红人 -->
            <el-table-column :sortable="false" label="红人" prop="celeb_type_name" align="center" width="260">
              <template slot-scope="scope">
                <div class="redHeadClass">
                  <RedHead :name="scope.row.celeb_nickname" :type="scope.row.celeb_type" :type-name="scope.row.celeb_type_name" :avatar-url="scope.row.celeb_pic"/>
                </div>
              </template>
            </el-table-column>
            <el-table-column :sortable="false" label="推广形式/商品/投放日期" prop="plateform_name" align="left" min-width="300">
              <template slot-scope="scope">
                <!-- 一般推广 -->
                <div v-if="scope.row.work_type === 0" class="generaPro">
                  <div class="goodsDisplay">
                    <div>
                      <div class="goodsdistop">
                        <div class="canClick underline" @click="handleOpenDetail(scope.row)">{{ scope.row.work_no }}</div>
                        <div class="goodsdistopLeft">
                          <img :src="BASE_CDN_API+scope.row.plateform_icon" class="image" alt=""/>
                          <span class="bold vm">{{ scope.row.work_type_name }}—{{ scope.row.promote_type_name }}{{ scope.row.has_link ? '/'+scope.row.has_link : '' }}</span>
                        </div>
                        <div class="goodsdistopRight">
                          <span class="pubTime">{{ scope.row.publish_time }}</span>
                        </div>
                      </div>
                      <div class="goodsdisbom">
                        <span v-for="(c,ic) in scope.row.product" :key="ic">
                          {{ c.goods_name }} <span v-if="ic !== scope.row.product.length - 1">&nbsp;|&nbsp;</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- 直播推广 -->
                <div v-if="scope.row.work_type === 1" class="livePro">
                  <div class="livetop">
                    <div class="liveInfo">
                      <div class="canClick underline" @click="handleOpenDetail(scope.row)">{{ scope.row.work_no }}</div>
                      <div class="infoLeft">
                        <img :src="BASE_CDN_API+scope.row.plateform_icon" class="image" alt=""/>
                        <span class="bold vm">{{ scope.row.work_type_name }}—{{ scope.row.promote_type_name }}{{ scope.row.has_link ? '/'+scope.row.has_link : '' }}</span>
                      </div>
                      <div class="infoMiddle">
                        <span class="pubTime">{{ scope.row.publish_time }}</span>
                      </div>
                      <div class="infoRight">
                        <!-- 直播间信息 -->
                        <LiveRoomInfo :work_id="scope.row.work_id"/>
                      </div>
                    </div>
                    <div class="liveUser">
                      <span>
                        {{ scope.row.project_name }}<br/>
                        {{ scope.row.create_user }}
                      </span>
                    </div>
                    <div class="liveCost">
                      <span style="font-size:16px;" class="red bold">
                        <p v-if="scope.row.can_watch_cost" class="mg_0">¥{{ amountFormat(scope.row.cost) }}</p>
                        <p v-else class="mg_0">****</p>
                      </span>
                    </div>
                  </div>
                  <div class="liveBom">
                    <!-- 每一条产品循环-->
                    <div v-for="(c,ic) in scope.row.product" :key="ic" class="everyProduce">
                      <div class="e1">
                        <div class="bold">{{ c.goods_name }}</div>
                        <div class="mechanism">{{ c.price_system }}</div>
                      </div>
                      <div class="e2"> </div>
                      <div class="e3">
                        <div>
                          <div class="fz-s">
                            佣金<span class="yellow3c bold">{{ Number(rideClac(c.celeb_charges,100)) }}%</span>
                            <span v-if="c.ensure_roi">保ROI：<span class="yellow3c bold">{{ c.ensure_roi }}</span></span>
                            <span v-else>不保ROI</span>
                          </div>
                          <div style="margin-top:3px" class="fz-s">
                            保本数：<span class="yellow3c bold">{{ c.ensure_sale_number }}</span>
                            <span class="red94 bold">{{ c.is_lose_money == 1 ? '纯佣亏本' : '纯佣不亏本' }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <!-- 归属方案/创建人 -->
            <el-table-column :sortable="false" label="归属方案/创建人" prop="project_name" align="left" min-width="160">
              <template slot-scope="scope">
                <span>{{ scope.row.project_name }}</span><br/>
                <span>{{ scope.row.create_user }}</span>
              </template>
            </el-table-column>
            <!-- 推广金额/投放日期 -->
            <el-table-column :sortable="false" label="推广金额/佣金/返利" prop="cost" align="right" min-width="140">
              <template slot-scope="scope">
                <div class="bold">
                  <div class="red bold">
                    <span v-if="scope.row.can_watch_cost" style="font-size:16px;">¥{{ amountFormat(scope.row.cost) }}</span>
                    <span v-else style="font-size:16px;">****</span>
                  </div>
                  <div v-if="scope.row.commission_rate">佣金<span class="yellow3c">{{ rideClac(Number(scope.row.commission_rate),100) }}%</span></div>
                  <div v-if="scope.row.rebate">返利<span class="yellow3c">¥{{ amountFormat(Number(scope.row.rebate)) }}</span></div>
                </div>
              </template>
            </el-table-column>
            <!-- 合同状态 -->
            <el-table-column :sortable="false" label="合同状态" prop="contract_no" align="center" width="160">
              <template slot-scope="scope">
                <!-- 受合同状态影响"-->
                <div v-if="scope.row.contract_status == '20'">
                  {{ scope.row.contract_no }}
                </div>
                <!-- 如果推广状态执行中35且合同状态为未关联 -->
                <div v-else-if="scope.row.contract_status == '10' && scope.row.status == '35'">
                  <span>未关联</span><br/>
                </div>
                <div v-else>
                  <span>未关联</span>
                </div>
              </template>
            </el-table-column>
            <!-- 验收状态 -->
            <el-table-column :sortable="false" label="验收状态" prop="check_status" align="center" width="140">
              <template slot-scope="scope">
                <!-- 未验收的情况当验收状态是未验收并且已经关联合同-->
                <div v-if="scope.row.check_status == '10'">
                  <span>未验收</span><br/>
                </div>
                <!-- 验收中 -->
                <div v-else-if="scope.row.check_status == '20'">
                  <span>验收待确认</span><br/>
                </div>
                <!-- 验收完成 -->
                <div v-else-if="scope.row.check_status == '30'">
                  <span>验收完成</span><br/>
                </div>
              </template>
            </el-table-column>
            <!-- 推广状态 -->
            <el-table-column :sortable="false" label="推广状态" prop="status" align="center" width="140">
              <template slot-scope="scope">
                <div>
                  <div v-if="scope.row.status == '70'">合作已取消</div>
                  <div v-else-if="scope.row.status == '35'">执行中</div>
                  <div v-else-if="scope.row.status == '80'">完成</div>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>

      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    </div>
  </div>

</template>

<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/promoteImplementation'
import ApiPuc from '@/api/mediaPromotion/promotionSchemeList'
import { GetBaseDataByCodetype } from '@/api/common'
import { GetBrandBaseInfo } from '@/api/media' // 获取品牌
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import RedHead from '../components/RedHead'
import LiveRoomInfo from '../components/LiveRoomInfo' // 直播间信息
export default {
  name: 'PromotionCheckListForCourse',
  directives: { waves },
  components: {
    Pagination,
    RedHead,
    LiveRoomInfo
  },
  props: {
    id: {
      type: Number
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      productList: [], // 商品list
      acceptanceList: [], // 验收状态
      statusList: [], // 状态
      platformList: [], // 平台
      worktypeList: [], // 形式
      typeList: [
        {
          name: '红人昵称',
          value: 1
        },
        {
          name: '创建人',
          value: 2
        },
        {
          name: '合同编号',
          value: 3
        },
        {
          name: '推广号',
          value: 4
        }
      ],
      activeTableRow: {},
      listLoading: false,
      summary: false,
      summaryHeight: 0,
      total: 0,
      sum_data: 0,
      field_conf: {},
      selectedList: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        project_id: this.id,
        type: 1,
        celeb_nickname: '',
        create_user: '',
        work_no: '',
        contract_no: '',
        promote_time: '', // parseTime(new Date(new Date().getTime()), "{y}-{m}")
        product_id_list: []
      },
      list: [],
      spanArr: [],
      position: '',
      filter_type: '1',
      arrList: [] // 传入右侧抽屉的值
    }
  },
  watch: {
    id(newValue, oldValue) {
      this.$set(this.listQuery, 'project_id', newValue)
      this.getList()
    }
  },
  mounted() {},
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    rideClac,
    parseTime,
    amountFormat,
    // 切换搜索条件
    handleChangeFilter() {
      this.listQuery.celeb_nickname = '' // 红人昵称
      this.listQuery.create_user = '' // 创建人
      this.listQuery.contract_no = '' // 合同编号
      this.listQuery.work_no = '' // 推广号
    },
    // 搜索
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then(response => {
        if (response.data.res_status_code == 0) {
          this[strList] = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBrandBaseInfo().then(res => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取推广状态
      Api.GetCelebPromoteStatus({
        typeId: 32
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.statusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取商品的list
      ApiPuc.GetProductListOfProject({
        project_id: this.id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.productList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.handleCommonReauest('cele_plateform_code', 'platformList') // 平台
      this.handleCommonReauest('cele_work_type', 'worktypeList') // 形式
      this.handleCommonReauest('celeb_promote_check_status', 'acceptanceList') // 验收状态
    },
    getList() {
      this.listLoading = true
      const listQuery = JSON.parse(JSON.stringify(this.listQuery))
      listQuery.product_id_list = listQuery.product_id_list.join(',')
      Api.GetExecuteListV2ForProject(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          this.sum_data = res.data.res_content.sum_data
          this.rowspan()
          this.$nextTick(() => {
            this.$refs['table'].doLayout()
          })
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取相同的行数
    rowspan() {
      // 每次调用清空数据
      this.spanArr = []
      this.position = 0
      this.list.forEach((item, index) => {
        if (index === 0) {
          this.spanArr.push(1)
          this.position = 0
        } else {
          if (this.list[index].package_id === this.list[index - 1].package_id) {
            this.spanArr[this.position] += 1
            this.spanArr.push(0)
          } else {
            this.spanArr.push(1)
            this.position = index
          }
        }
      })
    },
    // 合并行
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 0 || column.property === 'contract_no' || column.property === 'status') {
        const _row = this.spanArr[rowIndex]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
      // 合并列
      if (row.work_type === 1) {
        if (column.property === 'plateform_name') {
          return [1, 3]
        } else if (
          column.property === 'project_name' ||
          column.property === 'cost'
        ) {
          return [0, 0]
        }
      }
    },
    // 设置行的类
    changeRowClass({ row, rowIndex }) {
      // if (row.is_packaged == 1) {
      //   return "activeRow";
      // }
    },
    // 设置单元格的类名
    changeCellClass({ row, column, rowIndex, columnIndex }) {
      // if (columnIndex == 0 && this.spanArr[rowIndex] > 1) {
      //   return "package";
      // } else if (columnIndex == 0 && this.spanArr[rowIndex] <= 1) {
      //   return "hidden";
      // }
    },
    // 推广详情
    handleOpenDetail(obj) {
      let toPath = ''
      if (obj.work_type !== 1) {
        toPath = 'promotionDetail'
      } else {
        toPath = 'livePromotionDetail'
      }
      this.$emit('handleOpenDetailspCallBack')
      this.$router.push({
        path: toPath,
        query: {
          work_no: obj.work_no,
          backUrl: 'promotionSchemeList',
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.mr-10 {
  margin-right: 10px;
}
.genbom {
  padding-left: 26px;
  padding-right: 10px;
}
.canClick {
  color: #6e8af9;
  cursor: pointer;
  font-weight: 700;
}
.goodsDisplay{
    display: flex;
    align-items: center;
    .goodsdistop{
        .goodsdistopLeft{
            padding:2px 8px;
            display: inline-block;
            background:#f2f2f2;
            border-radius:8px;
            .image{
                width:20px;
                height:20px;
                vertical-align: middle;
            }

        }
        .goodsdistopRight{
            margin-left:20px;
            display: inline-block;
            .pubTime{
                color:#9a9a9a;
            }
        }
    }
    .goodsdisbom{
        line-height: 18px;
    }
}
.livePro{
  // 直播上
  .livetop{
      display: flex;
      align-items: center;
      height:60px;
      .liveInfo{
          flex:15;
          .infoLeft{
              .image{
                  width:20px;
                  height:20px;
                  vertical-align: middle;
              }
              padding:2px 8px;
              display: inline-block;
              border-radius:8px;
              background:#f2f2f2;
          }
          .infoMiddle{
              margin-left:20px;
              display: inline-block;
              .pubTime{
                  color:#9a9a9a;
              }
          }
          .infoRight{
              margin-left:20px;
              display: inline-block;
          }
      }
      .liveUser{
          flex:8;
          display: flex;
          align-items: center;
          padding-left:10px;
      }
      .liveCost{
          flex:7;
          display: flex;
          align-items: center;
          justify-content: flex-end;
      }
  }
  // 直播下
  .liveBom{
      .everyProduce{
          display:flex;
          align-items: center;
          padding:10px 0;
          border-top:1px solid #eee;
          .e1{
              flex:15;
              .mechanism{
                  margin-top:3px;
              }
          }
          .e2{
              flex:8;
          }
          .e3{
              flex:7;
              display: flex;
              justify-content: flex-end;
              text-align: right;
          }
      }
  }
}
.yellow3c {
  color:#e6a23c;
}
.red94 {
  color:#f56c6c;
}
.redHeadClass{
  display:flex;
  align-items:center;
  justify-content:center;
  text-align: left;
}

</style>
