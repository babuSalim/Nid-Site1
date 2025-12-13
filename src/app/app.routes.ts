import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Nid } from './pages/about/nid/nid';
import { Officers } from './pages/about/officers/officers';
import { EnrollNid } from './pages/about/enroll-nid/enroll-nid';
import { NidVerification } from './pages/about/nid-verification/nid-verification';
import { VoterRegProgress } from './pages/about/voter-reg-progress/voter-reg-progress';
import { Perp } from './pages/project/perp/perp';
import { Finidc } from './pages/project/finidc/finidc';
import { Lawsandrules } from './pages/laws/lawsandrules/lawsandrules';
import { Nidlaw } from './pages/laws/nidlaw/nidlaw';
import { Penalties } from './pages/laws/penalties/penalties';
import { Amendment } from './pages/services/amendment/amendment';
import { Duplicatenid } from './pages/services/duplicatenid/duplicatenid';
import { Receivingservices } from './pages/services/receivingservices/receivingservices';
import { Validity } from './pages/services/validity/validity';
import { FAQ } from './pages/faq/faq';
import { Contact } from './pages/contact/contact';

import { Download } from './pages/download/download';

//right sidebar
import { NoticeBoard } from './pages/notice-board/notice-board';
import { TenderNotices } from './pages/tender-notices/tender-notices';
import { Circulars } from './pages/circulars/circulars';
import { Recruitments } from './pages/recruitments/recruitments';
import { IdeaProject } from './pages/idea-project/idea-project';


//Administration: Notice Upload
import { NoticeAdd } from './pages/notice-add/notice-add';



//import { PrivacyComponent } from './pages/privacy/privacy.component';

export const routes: Routes = [
  { path: '', component: Home },        // default (Home)
  { path: 'home', component: Home },

  { path: 'about/nid', component: Nid },
  { path: 'about/enroll_nid', component: EnrollNid },
  { path: 'about/officers', component: Officers },
  { path: 'about/nid_verification', component: NidVerification },
  { path: 'about/voter_reg_progress', component: VoterRegProgress },

  { path: 'project/perp', component: Perp },
  { path: 'project/finidc', component: Finidc },

  { path: 'laws/lawsandrules', component: Lawsandrules },
  { path: 'laws/nidlaw', component: Nidlaw },
  { path: 'laws/penalties', component: Penalties },

  { path: 'services/amendment', component: Amendment },
  { path: 'services/duplicatenid', component: Duplicatenid },
  { path: 'services/receivingservices', component: Receivingservices },
  { path: 'services/validity', component: Validity },

  { path: 'download', component: Download },

  { path: 'faq', component: FAQ },
  
  { path: 'connect', component: Contact },


  //right sidebar
  { path: 'notices', component: NoticeBoard },
  { path: 'tenders', component:TenderNotices },
  { path: 'circulars', component:Circulars },
  { path: 'recruitments', component:Recruitments },
  { path: 'idea', component:IdeaProject },

  //Administration: Notice Upload
  { path: 'notices-add', component:NoticeAdd },

  //{ path: 'privacy', component: PrivacyComponent },
  { path: '**', redirectTo: '' }                 // wildcard redirect
];

















/*import { Routes } from '@angular/router';

export const routes: Routes = [];*/
