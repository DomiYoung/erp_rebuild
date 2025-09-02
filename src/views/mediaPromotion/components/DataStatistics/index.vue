<template>
  <div class="w100">
    <div class="allmeadia">
      <div class="whitebg pd10" style="margin:0 0 10px 0">
        <div class="fz-m bold">概览数据</div>
        <div class="flex_between_center pd0_10">
          <div v-for="(item,index) in dataSummary" :key="index" class="flex_start_start flex_column pd10 dataItem">
            <count-to :start-val="0" :end-val="item.number" :duration="500" class="fz-l bold" />

            <div class="fz-s" style="margin:10px 0 0 0">{{ item.name }}</div>
          </div>
        </div>
      </div>
      <div class="allmeadiafilter whitebg">
        <div class="flex_between_center">
          <div>
            <el-select v-trim v-model="listQuery.cele_plateform_code" clearable filterable placeholder="平台" style="width: 180px;" class="filter-item">
              <el-option v-for="item in platformList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-select v-trim v-model="listQuery.cele_work_type" clearable filterable placeholder="形式" style="width: 180px;" class="filter-item">
              <el-option v-for="item in worktypeList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>

            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          </div>
          <div class="fz-m bold">推广数据 {{ count }}条</div>
        </div>

      </div>
      <el-row>
        <el-col :span="24">
          <el-table v-loading="listLoading" ref="table" :height="height-summaryHeight-50" :key="0" :data="list" class="tableS w100" fit style="width:100%;">
            <template v-for="(item,index) in field_conf.field_list">
              <el-table-column v-if="item.field_code=='celeb_nickname'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                  <RedHead :name="scope.row.celeb_nickname" :type="scope.row.celeb_type" :type-name="scope.row.celeb_type_name"/>

                </template>
              </el-table-column>
              <el-table-column v-else-if="item.field_code=='product_names'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                  <el-popover placement="top-start" title="商品信息" width="400" trigger="hover">
                    <div class="fz-s">
                      <span v-for="(a,i) in scope.row.product_list">{{ `${i+1}，${a.goods_name}` }}<br/></span>
                    </div>
                    <div slot="reference" class="ellipsis">
                      <span v-for="(a,i) in scope.row.product_list">{{ `${i+1}，${a.goods_name}` }}<br/></span>
                    </div>
                  </el-popover>
                </template>
              </el-table-column>
              <el-table-column v-else-if="item.field_code=='plateform_name'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                  <img :src="baseCDNUrl+scope.row.plateform_icon" class="image" />
                  <span>{{ scope.row.work_type_name }}</span>
                </template>
              </el-table-column>
              <el-table-column v-else-if="item.field_code=='publish_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                  <span>{{ parseTime(scope.row.publish_time,"{y}-{m}") }}</span>
                </template>
              </el-table-column>
              <el-table-column v-else-if="item.field_code=='play_count'||item.field_code=='interact_count'||item.field_code=='cost'||item.field_code=='per_initeract_cost'||item.field_code=='thousand_play_cost'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
                </template>
              </el-table-column>
              <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                  <span>{{ scope.row[item.field_code] }}</span>
                </template>
              </el-table-column>
            </template>
          </el-table>
        </el-col>
      </el-row>

      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    </div>
  </div>

</template>

<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/components/dataStatistics'
import { GetBaseDataByCodetype } from '@/api/common'
import { GetBrandBaseInfo } from '@/api/media' // 获取品牌
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { parseTime, amountFormat } from '@/utils/index'
import RedHead from '../RedHead'
import CountTo from 'vue-count-to'
export default {
  name: 'DataStatistics',
  directives: { waves },
  components: {
    Pagination,
    RedHead,
    CountTo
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
      platformList: [], // 平台
      worktypeList: [], // 形式
      activeTableRow: {},
      listLoading: false,
      summary: false,
      summaryHeight: 0,
      total: 0,
      selectedList: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        project_id: this.id,
        product_name: '',
        celeb_nickname: ''
      },
      list: [],
      spanArr: [],
      position: '',
      baseCDNUrl: process.env.BASE_CDN_API,
      dataSummary: [],
      count: 0,
      field_conf: {}
    }
  },
  watch: {
    id(newValue, oldValue) {
      this.getInfo()
      this.getList()
    }
  },
  mounted() {},
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    amountFormat,
    // 切换搜索条件
    handleChangeFilter() {
      this.listQuery.celeb_nickname = '' // 红人昵称
      this.listQuery.create_user = '' // 创建人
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
      this.dataSummary = []
      Api.GetReviewDataSummary({ project_id: this.id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.dataSummary.push({
            name: '播放/阅读数量',
            number: res.data.res_content.play_count
          })
          this.dataSummary.push({
            name: '互动数',
            number: res.data.res_content.interact_count
          })
          this.dataSummary.push({
            name: '推广费用',
            number: res.data.res_content.cost
          })
          this.dataSummary.push({
            name: '单位互动成本',
            number: res.data.res_content.per_initeract_cost
          })
          this.dataSummary.push({
            name: '千次阅读/播放价格 ',
            number: res.data.res_content.thousand_play_cost
          })
          this.count = res.data.res_content.promote_count
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.handleCommonReauest('cele_plateform_code', 'platformList') // 平台
      this.handleCommonReauest('cele_work_type', 'worktypeList') // 形式
    },
    getList() {
      this.listLoading = true
      Api.GetReviewDataList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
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
    }
  }
}
</script>
