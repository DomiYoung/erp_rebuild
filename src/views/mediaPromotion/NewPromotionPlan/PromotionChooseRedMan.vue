<template>
  <!-- // 选择红人 todo 克帅 -->
  <div>
    <el-drawer :visible.sync="drawer" :size="700" :append-to-body="true" title="选择红人" direction="rtl">
      <div class="contain allmeadia">
        <div class="flex_inherit_center">
          <div></div>
          <div>
            <el-input v-trim v-model="listQuery[nick_name]" :placeholder="placeholderName" clearable class="input-with-select">
              <el-select slot="prepend" v-model="nickSelected" placeholder="请选择" @change="changeQueryData">
                <el-option label="红人昵称" value="1"/>
                <el-option label="平台id" value="2"/>
              </el-select>
            </el-input>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          </div>
        </div>
        <div v-loading="loading">
          <div v-if="list.length>0" class="containcon">
            <div v-for="item in list" :key="item.celeb_id" class="flex_between_center mt10">
              <div>
                <el-avatar style="display:inline-block;vertical-align:middle" size="large">
                  <img v-if="item.celeb_pic" :src="item.celeb_pic"/>
                  <span>{{ item.nick_name | capitalize }}</span>
                </el-avatar>
                <span class="fz-s inline-block mr_20">{{ item.nick_name }}</span>
                <div style="display:inline-block;vertical-align: middle;">
                  <tag
                    v-for="v in item.celeb_lable"
                    :key="v.label_id"
                    :style-options="{
                      'border-color': v.label_colour,
                      color: v.label_colour,
                      'background-color': '#fff'
                    }"
                  >
                    {{ v.label_name }}
                  </tag>
                </div>
              </div>
              <div class="flex_between_center">
                <div style="margin-right: 10px;">
                  <el-tag v-if="item.is_black==1" type="info">黑名单</el-tag>
                </div>
                <el-button v-waves :disabled="item.is_black==1" class="filter-item" @click="handleChange(item)">添加</el-button>
              </div>
            </div>
          </div>
          <div v-else class="flex_center_center containcon noMore">暂无数据</div>
        </div>

      </div>
      <Pagination v-show="total>0" :small="true" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </el-drawer>
  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/newPromotionPlan'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import tooltip from '@/directive/tooltip'
export default {
  name: 'PromotionChooseRedMan',
  directives: { waves, tooltip },
  components: {
    Pagination
  },
  filters: {
    capitalize(val) {
      if (val.length > 2) {
        return val.slice(0, 2)
      } else {
        return val
      }
    }
  },
  props: {
    // 传入的promoteLiveType区分一般推广还是直播
    promoteLiveType: {
      type: Number
    },
    // 由外面传递过来得list
    passList: {
      type: Array,
      default: () => {
        return []
      }
    }
  },

  data() {
    return {
      loading: false,
      drawer: false, // 抽屉
      listQuery: {
        page_size: 20,
        page_no: 1,
        celeb_nickname: '' // 红人昵称
      },
      total: 0,
      list: [], // 全部红人列表
      nickSelected: '1' // 默认红人昵称
    }
  },
  computed: {
    placeholderName() {
      return this.nickSelected === '1' ? '输入红人昵称/红人平台昵称搜索红人' : '输入平台id搜索红人'
    },
    nick_name() {
      return this.nickSelected === '1' ? 'celeb_nickname' : 'platform_id'
    }
  },
  methods: {
    handleOpen() {
      this.drawer = true
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 搜索
    getList() {
      this.$set(this, 'list', [])
      this.loading = true
      Api.GetCelebrityList(this.listQuery).then(res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.$set(this, 'list', JSON.parse(JSON.stringify(data)))
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 添加选中
    handleChange(item) {
      this.$emit('handleUpdateList', item, this.promoteLiveType)
    },
    // 下拉选择平台id/红人昵称
    changeQueryData() {
      this.$set(this.listQuery, 'celeb_nickname', '')
      this.$set(this.listQuery, 'platform_id', '')
    }
  },
  //! 比对得方法
  handleComparison() {
    this.selectedList.forEach(item => {
      this.list.forEach(a => {
        if (item.celeb_id === a.celeb_id) {
          this.$set(a, 'selected', 1)
        }
      })
    })
  }

}
</script>

<style scoped>
.contain {
  padding: 30px 20px;
}
.containcon {
  margin-top: 20px;
  height: 620px;
  overflow: auto;
}
.c67 {
  color: #67a9f0;
  cursor: pointer;
}
.mr20 {
  margin-right: 20px;
}
.contain >>> .el-avatar {
  background: #688cf5;
}
.contain >>> .el-avatar--large {
  width: 48px;
  height: 48px;
  line-height: 48px;
}
.mt10 {
  margin-top: 10px;
}
.el-tag {
  margin-bottom: 2px;
}

.contain >>> .input-with-select{
  width: 350px;
}

.contain >>> .input-with-select .el-input-group__prepend {
  background-color: #fff;
  width: 100px;
}
.noMore{
  font-size: 14px;
  color: #555;
}
</style>
