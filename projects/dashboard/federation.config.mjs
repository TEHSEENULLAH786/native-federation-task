import { withNativeFederation, shareAll } from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'dashboard',

  exposes: {
    './Component': './projects/dashboard/src/app/dashboard/dashboard.component.ts',
  },

  shared: shareAll({ requiredVersion: 'auto' }),

  skip: ['rxjs/ajax', 'rxjs/fetch', 'rxjs/testing', 'rxjs/webSocket'],
});
