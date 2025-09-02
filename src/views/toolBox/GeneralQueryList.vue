<template>
  <!-- 通用查询 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input
            v-trim
            v-model="listQuery.report_name"
            placeholder="报表名称"
            class="filter-item"
            clearable
            filterable
            style="width: 150px"
            @keyup.enter.native="handleFilter"
          />
          <el-checkbox v-model="listQuery.is_expectpage" :true-label="1" :false-label="0" class="filter-item">不看已引用报表</el-checkbox>
        </div>
        <div slot="searchButton" style="margin-left: 10px">
          <el-button :loading="listLoading" type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
        </div>
      </AdvancedSearch>
    </div>
    <div v-loading="listLoading" style="width:100%;height:80vh;margin-top:10px;overflow:auto">
      <div v-if="list&&list.length>0">
        <waterfall :col="col" :width="270" :gutter-width="10" :data="list">
          <template>
            <div v-for="item in list" :key="item.id" class="box-container">
              <el-card>
                <div slot="header">
                  <span class="category-title">{{ item.category_label }}</span>
                </div>
                <div v-for="value in getDetailDataLists(item.detailDataLists)" :key="value.id">
                  <div
                    class="pointer name"
                    @click="
                      handleOpen(value.function_code, value.function_name, value.id)
                    "
                  >
                    <span style="display:flex">
                      <svg-icon
                        :class-name="value.icon?value.icon:'dataanalysis'"
                        :icon-class="value.icon?value.icon:'dataanalysis'"
                      />
                      <el-tooltip :content="value.function_name" class="item" effect="dark" placement="top">
                        <span class="text">{{ value.function_name }}</span>
                      </el-tooltip>
                    </span>
                    <i class="el-icon-arrow-right"></i>
                  </div>
                </div>
              </el-card>
            </div>
          </template>
        </waterfall>
      </div>
    </div>
  </div>
</template>

<script>
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetFinanceReportList } from '@/api/toolBox'
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'

export default {
  name: 'GeneralQueryList',
  directives: { waves },
  components: {
    // 组件的引用
    // 高级搜索
    AdvancedSearch
  },
  data() {
    return {
      list: [],
      listLoading: false,
      screenWidth: document.body.clientWidth,
      listQuery: {
        is_expectpage: 1
      }
    }
  },
  computed: {
    col() {
      const that = this
      // 左侧侧边栏宽度180px padding20px 180+20+20=220
      // 270+10=280
      return Math.floor((that.screenWidth - 220) / 280)
    },
    getDetailDataLists() {
      const that = this
      return (arr) => {
        return arr.filter(a => that.checkPermissionByMeta(
          a.function_code,
          that.$route.meta.page_functions
        ) === '9')
      }
    }
  },
  created() {
    this.getList()
  },
  mounted() {
    window.onresize = () => {
      return (() => {
        window.screenWidth = document.body.clientWidth
        this.screenWidth = window.screenWidth
      })()
    }
  },
  methods: {
    deepClone,
    checkPermissionByMeta,
    // 获取列表数据
    getList() {
      this.listLoading = true
      GetFinanceReportList({ ...this.listQuery }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = []
          this.$nextTick(() => {
            this.list = deepClone(response.data.res_content)
            this.$waterfall.forceUpdate()
          })
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    handleOpen(controller_label, function_name, id) {
      this.$router.push({
        path: `/toolBox/generalQuery/${controller_label}`,
        query: { t: +Date.now(), controller_label, function_name, id }
      })
    },
    handleFilter() {
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  padding: 8px;
}

/deep/ {
  .el-card {
    margin-bottom: 10px;
  }
  .el-card__header {
    padding: 10px;
  }
  .el-card__body {
    padding: 10px 0 10px 0;
    .svg-icon {
      font-size: 20px;
      color: #8cb5c5;
    }
  }
  .el-card.is-always-shadow {
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  }
}
.name {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-content: space-around;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  padding: 6px 10px;
  border-bottom: 1px solid #ececec;
  &:hover {
    background-color: #eceffa;
  }
}
.category-title {
  width: 100%;
  // font-weight: 700;
}
.text {
  max-width: 200px;
  font-size: 14px;
}
.category-title,
.text {
  display: inline-block;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  margin: 0 0 0 5px;
}
</style>
